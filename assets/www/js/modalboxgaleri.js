/* ========================================================================
 * Bootstrap: gmodal.js v3.3.7
 * http://getbootstrap.com/javascript/#gmodals
 * ========================================================================
 * Copyright 2011-2016 Twitter, Inc.
 * Licensed under MIT (https://github.com/twbs/bootstrap/blob/master/LICENSE)
 * ======================================================================== */


+function ($) {
  'use strict';

  // gmodal CLASS DEFINITION
  // ======================

  var gmodal = function (element, options) {
    this.options             = options
    this.$body               = $(document.body)
    this.$element            = $(element)
    this.$dialog             = this.$element.find('.gmodal-dialog')
    this.$backdrop           = null
    this.isShown             = null
    this.originalBodyPad     = null
    this.scrollbarWidth      = 0
    this.ignoreBackdropClick = false

    if (this.options.remote) {
      this.$element
        .find('.gmodal-content')
        .load(this.options.remote, $.proxy(function () {
          this.$element.trigger('loaded.bs.gmodal')
        }, this))
    }
  }

  gmodal.VERSION  = '3.3.7'

  gmodal.TRANSITION_DURATION = 300
  gmodal.BACKDROP_TRANSITION_DURATION = 150

  gmodal.DEFAULTS = {
    backdrop: true,
    keyboard: true,
    show: true
  }

  gmodal.prototype.toggle = function (_relatedTarget) {
    return this.isShown ? this.hide() : this.show(_relatedTarget)
  }

  gmodal.prototype.show = function (_relatedTarget) {
    var that = this
    var e    = $.Event('show.bs.gmodal', { relatedTarget: _relatedTarget })

    this.$element.trigger(e)

    if (this.isShown || e.isDefaultPrevented()) return

    this.isShown = true

    this.checkScrollbar()
    this.setScrollbar()
    this.$body.addClass('gmodal-open')

    this.escape()
    this.resize()

    this.$element.on('click.dismiss.bs.gmodal', '[data-dismiss="gmodal"]', $.proxy(this.hide, this))

    this.$dialog.on('mousedown.dismiss.bs.gmodal', function () {
      that.$element.one('mouseup.dismiss.bs.gmodal', function (e) {
        if ($(e.target).is(that.$element)) that.ignoreBackdropClick = true
      })
    })

    this.backdrop(function () {
      var transition = $.support.transition && that.$element.hasClass('fade')

      if (!that.$element.parent().length) {
        that.$element.appendTo(that.$body) // don't move gmodals dom position
      }

      that.$element
        .show()
        .scrollTop(0)

      that.adjustDialog()

      if (transition) {
        that.$element[0].offsetWidth // force reflow
      }

      that.$element.addClass('in')

      that.enforceFocus()

      var e = $.Event('shown.bs.gmodal', { relatedTarget: _relatedTarget })

      transition ?
        that.$dialog // wait for gmodal to slide in
          .one('bsTransitionEnd', function () {
            that.$element.trigger('focus').trigger(e)
          })
          .emulateTransitionEnd(gmodal.TRANSITION_DURATION) :
        that.$element.trigger('focus').trigger(e)
    })
  }

  gmodal.prototype.hide = function (e) {
    if (e) e.preventDefault()

    e = $.Event('hide.bs.gmodal')

    this.$element.trigger(e)

    if (!this.isShown || e.isDefaultPrevented()) return

    this.isShown = false

    this.escape()
    this.resize()

    $(document).off('focusin.bs.gmodal')

    this.$element
      .removeClass('in')
      .off('click.dismiss.bs.gmodal')
      .off('mouseup.dismiss.bs.gmodal')

    this.$dialog.off('mousedown.dismiss.bs.gmodal')

    $.support.transition && this.$element.hasClass('fade') ?
      this.$element
        .one('bsTransitionEnd', $.proxy(this.hidegmodal, this))
        .emulateTransitionEnd(gmodal.TRANSITION_DURATION) :
      this.hidegmodal()
  }

  gmodal.prototype.enforceFocus = function () {
    $(document)
      .off('focusin.bs.gmodal') // guard against infinite focus loop
      .on('focusin.bs.gmodal', $.proxy(function (e) {
        if (document !== e.target &&
            this.$element[0] !== e.target &&
            !this.$element.has(e.target).length) {
          this.$element.trigger('focus')
        }
      }, this))
  }

  gmodal.prototype.escape = function () {
    if (this.isShown && this.options.keyboard) {
      this.$element.on('keydown.dismiss.bs.gmodal', $.proxy(function (e) {
        e.which == 27 && this.hide()
      }, this))
    } else if (!this.isShown) {
      this.$element.off('keydown.dismiss.bs.gmodal')
    }
  }

  gmodal.prototype.resize = function () {
    if (this.isShown) {
      $(window).on('resize.bs.gmodal', $.proxy(this.handleUpdate, this))
    } else {
      $(window).off('resize.bs.gmodal')
    }
  }

  gmodal.prototype.hidegmodal = function () {
    var that = this
    this.$element.hide()
    this.backdrop(function () {
      that.$body.removeClass('gmodal-open')
      that.resetAdjustments()
      that.resetScrollbar()
      that.$element.trigger('hidden.bs.gmodal')
    })
  }

  gmodal.prototype.removeBackdrop = function () {
    this.$backdrop && this.$backdrop.remove()
    this.$backdrop = null
  }

  gmodal.prototype.backdrop = function (callback) {
    var that = this
    var animate = this.$element.hasClass('fade') ? 'fade' : ''

    if (this.isShown && this.options.backdrop) {
      var doAnimate = $.support.transition && animate

      this.$backdrop = $(document.createElement('div'))
        .addClass('gmodal-backdrop ' + animate)
        .appendTo(this.$body)

      this.$element.on('click.dismiss.bs.gmodal', $.proxy(function (e) {
        if (this.ignoreBackdropClick) {
          this.ignoreBackdropClick = false
          return
        }
        if (e.target !== e.currentTarget) return
        this.options.backdrop == 'static'
          ? this.$element[0].focus()
          : this.hide()
      }, this))

      if (doAnimate) this.$backdrop[0].offsetWidth // force reflow

      this.$backdrop.addClass('in')

      if (!callback) return

      doAnimate ?
        this.$backdrop
          .one('bsTransitionEnd', callback)
          .emulateTransitionEnd(gmodal.BACKDROP_TRANSITION_DURATION) :
        callback()

    } else if (!this.isShown && this.$backdrop) {
      this.$backdrop.removeClass('in')

      var callbackRemove = function () {
        that.removeBackdrop()
        callback && callback()
      }
      $.support.transition && this.$element.hasClass('fade') ?
        this.$backdrop
          .one('bsTransitionEnd', callbackRemove)
          .emulateTransitionEnd(gmodal.BACKDROP_TRANSITION_DURATION) :
        callbackRemove()

    } else if (callback) {
      callback()
    }
  }

  // these following methods are used to handle overflowing gmodals

  gmodal.prototype.handleUpdate = function () {
    this.adjustDialog()
  }

  gmodal.prototype.adjustDialog = function () {
    var gmodalIsOverflowing = this.$element[0].scrollHeight > document.documentElement.clientHeight

    this.$element.css({
      paddingLeft:  !this.bodyIsOverflowing && gmodalIsOverflowing ? this.scrollbarWidth : '',
      paddingRight: this.bodyIsOverflowing && !gmodalIsOverflowing ? this.scrollbarWidth : ''
    })
  }

  gmodal.prototype.resetAdjustments = function () {
    this.$element.css({
      paddingLeft: '',
      paddingRight: ''
    })
  }

  gmodal.prototype.checkScrollbar = function () {
    var fullWindowWidth = window.innerWidth
    if (!fullWindowWidth) { // workaround for missing window.innerWidth in IE8
      var documentElementRect = document.documentElement.getBoundingClientRect()
      fullWindowWidth = documentElementRect.right - Math.abs(documentElementRect.left)
    }
    this.bodyIsOverflowing = document.body.clientWidth < fullWindowWidth
    this.scrollbarWidth = this.measureScrollbar()
  }

  gmodal.prototype.setScrollbar = function () {
    var bodyPad = parseInt((this.$body.css('padding-right') || 0), 10)
    this.originalBodyPad = document.body.style.paddingRight || ''
    if (this.bodyIsOverflowing) this.$body.css('padding-right', bodyPad + this.scrollbarWidth)
  }

  gmodal.prototype.resetScrollbar = function () {
    this.$body.css('padding-right', this.originalBodyPad)
  }

  gmodal.prototype.measureScrollbar = function () { // thx walsh
    var scrollDiv = document.createElement('div')
    scrollDiv.className = 'gmodal-scrollbar-measure'
    this.$body.append(scrollDiv)
    var scrollbarWidth = scrollDiv.offsetWidth - scrollDiv.clientWidth
    this.$body[0].removeChild(scrollDiv)
    return scrollbarWidth
  }


  // gmodal PLUGIN DEFINITION
  // =======================

  function Plugin(option, _relatedTarget) {
    return this.each(function () {
      var $this   = $(this)
      var data    = $this.data('bs.gmodal')
      var options = $.extend({}, gmodal.DEFAULTS, $this.data(), typeof option == 'object' && option)

      if (!data) $this.data('bs.gmodal', (data = new gmodal(this, options)))
      if (typeof option == 'string') data[option](_relatedTarget)
      else if (options.show) data.show(_relatedTarget)
    })
  }

  var old = $.fn.gmodal

  $.fn.gmodal             = Plugin
  $.fn.gmodal.Constructor = gmodal


  // gmodal NO CONFLICT
  // =================

  $.fn.gmodal.noConflict = function () {
    $.fn.gmodal = old
    return this
  }


  // gmodal DATA-API
  // ==============

  $(document).on('click.bs.gmodal.data-api', '[data-toggle="gmodal"]', function (e) {
    var $this   = $(this)
    var href    = $this.attr('href')
    var $target = $($this.attr('data-target') || (href && href.replace(/.*(?=#[^\s]+$)/, ''))) // strip for ie7
    var option  = $target.data('bs.gmodal') ? 'toggle' : $.extend({ remote: !/#/.test(href) && href }, $target.data(), $this.data())

    if ($this.is('a')) e.preventDefault()

    $target.one('show.bs.gmodal', function (showEvent) {
      if (showEvent.isDefaultPrevented()) return // only register focus restorer if gmodal will actually get shown
      $target.one('hidden.bs.gmodal', function () {
        $this.is(':visible') && $this.trigger('focus')
      })
    })
    Plugin.call($target, option, this)
  })

}(jQuery);
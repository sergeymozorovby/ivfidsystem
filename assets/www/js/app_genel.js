// Init App
var myApp = new Framework7({
                           modalTitle: 'Framework7',
                           // Enable Material theme
                           material: true,
                           });

// Expose Internal DOM library
var $$ = Dom7;

// Add main view
var mainView = myApp.addView('.view-main', {
                             });
// Add another view, which is in right panel
var rightView = myApp.addView('.view-right', {
                              });

// Show/hide preloader for remote ajax loaded pages
// Probably should be removed on a production/local app

/* ===== Change statusbar bg when panel opened/closed ===== */
$$('.panel-left').on('open', function () {
                     $$('.statusbar-overlay').addClass('with-panel-left');
                     });
$$('.panel-right').on('open', function () {
                      $$('.statusbar-overlay').addClass('with-panel-right');
                      });
$$('.panel-left, .panel-right').on('close', function () {
                                   $$('.statusbar-overlay').removeClass('with-panel-left with-panel-right');
                                   });

var right_btn_html=$('#navbar_veli .right').html();
var left_btn_html=$('#navbar_veli .left').html();
var navigation_history =new Array();
var nav_history =new Array();
var optionsForDate = {
date: new Date(),
minDate: new Date(),
mode: 'date',
cancelButtonLabel: 'İptal',
doneButtonLabel: 'Tamam'
};


var optionsForTime = {
date: new Date(),
minDate: new Date(),
mode: 'time',
cancelButtonLabel: 'İptal',
doneButtonLabel: 'Tamam'
}; 
$( document ).ready(function() {
                    var bh=$(window).height()-120;
                    max_height='max-height: '+bh+'px; overflow-y: scroll;';
                    // $('#ajanda_secenekleri').height(bh);
                    $('.ajanda_suz_secenekleri').attr('style',max_height);  
                    $('#bebek_gelisimi_goster .modal-dialog').attr('style','width:95%;max-height: '+bh+'px') 
                    bc=bh-20;
                    $('#bebek_gelisimi_goster .modal-dialog iframe').attr('style','width:95%;max-height: '+bh+'px;min-height: '+bc+'px');
                    $('#kadin_gelisimi_goster .modal-dialog').attr('style','width:95%;max-height: '+bh+'px')  
                    $('#kadin_gelisimi_goster .modal-dialog iframe').attr('style','width:95%;max-height: '+bh+'px;min-height: '+bc+'px');
                    show_menu();
                    });

$('#dr_hasta_ara_isim').keyup(function(){ 
                              if($('#dr_hasta_ara_isim').val()!=''){
								  // if($('#dr_hasta_ara_isim_remove').length==0){
								  // $('#dr_hasta_ara_isim').after('<a id="dr_hasta_ara_isim_remove" onclick="inbox_temizle(\'#dr_hasta_ara_isim\');"><i class="fa fa-times" style="color: #999;font-size:2em;"></i></a>');
								  // }
                              }else{
								inbox_temizle('#dr_hasta_ara_isim');
                              }
                              });
$('#dr_hasta_ara_soyisim').keyup(function(){ 
                                 if($('#dr_hasta_ara_soyisim').val()!=''){
									 // if($('#dr_hasta_ara_soyisim_remove').length==0){
										// $('#dr_hasta_ara_soyisim').after('<a id="dr_hasta_ara_soyisim_remove" onclick="inbox_temizle(\'#dr_hasta_ara_soyisim\');"><i class="fa fa-times" style="color: #999;font-size:2em;"></i></a>');
									 // }
                                 }else{
									inbox_temizle('#dr_hasta_ara_soyisim');
                                 }
                                 });
$('#dr_hasta_ara_tel_no').keyup(function(){ 
                                if($('#dr_hasta_ara_tel_no').val()!=''){
									// if($('#dr_hasta_ara_tel_no_remove').length==0){
										// $('#dr_hasta_ara_tel_no').after('<a id="dr_hasta_ara_tel_no_remove" onclick="inbox_temizle(\'#dr_hasta_ara_tel_no\');"><i class="fa fa-times" style="color: #999;font-size:2em;"></i></a>');
									// }
								}else{
									inbox_temizle('#dr_hasta_ara_tel_no');
								}
                               });
function geturlservice(){
    var urlService  = "http://Demo.Gebex.Net/";
    var urlServiceImg  = "http://Demo.Gebex.Net/Resources/";
    
    var services = new Object();
    // debugLog('>dr_user_servis>>'+localStorage.getItem("dr_user_servis")+'>>hasta_user_servis>>'+localStorage.getItem("hasta_user_servis"));
    if(localStorage.getItem("dr_user_servis")==null && localStorage.getItem("hasta_user_servis")==null){
        services['urlService']  = "http://demo.gebex.net/";
        services['urlServiceImg'] = "http://demo.gebex.net/Resources/";
    }else if (localStorage.getItem("dr_user_servis")!=null && localStorage.getItem("hasta_user_servis")==null){
        urlServiceImg  = "http://"+localStorage.getItem("dr_user_servis")+"/Resources/";
        urlService  = "http://"+localStorage.getItem("dr_user_servis")+"/";
        services['urlService']=urlService;
        services['urlServiceImg']=urlServiceImg;
    }else if (localStorage.getItem("hasta_user_servis")!=null && localStorage.getItem("dr_user_servis")==null){
        urlService  = "http://"+localStorage.getItem("hasta_user_servis")+"/";
        urlServiceImg  = "http://"+localStorage.getItem("hasta_user_servis")+"/Resources/";
        services['urlService']=urlService;
        services['urlServiceImg']=urlServiceImg;
    }
    else {
        
        //ikiside dolu ise
        var hash = window.location.hash;
        // debugLog("geturlservice hash:"+hash);
        
        if (hash=='#hasta_login_panel') {
            urlService  = "http://"+localStorage.getItem("hasta_user_servis")+"/";
            urlServiceImg  = "http://"+localStorage.getItem("hasta_user_servis")+"/Resources/";
            services['urlService']=urlService;
            services['urlServiceImg']=urlServiceImg;
            
        }
        else {
            if(localStorage.getItem("hasta_login")==1){
                urlService  = "http://"+localStorage.getItem("hasta_user_servis")+"/";
                urlServiceImg  = "http://"+localStorage.getItem("hasta_user_servis")+"/Resources/";
                services['urlService']=urlService;
                services['urlServiceImg']=urlServiceImg;
                
            }
            else {
                urlServiceImg  = "http://"+localStorage.getItem("dr_user_servis")+"/Resources/";
                urlService  = "http://"+localStorage.getItem("dr_user_servis")+"/";
                services['urlService']=urlService;
                services['urlServiceImg']=urlServiceImg;
            }
        }
        
    }
    return services;
}
window.onpopstate = function(event){ 
    onLoad();
    
};

jQuery.loadScript = function (url, callback) {
    jQuery.ajax({
                url: url,
                dataType: 'script',
                success: callback,
                async: true
                });
}


var app = document.URL.indexOf( 'http://' ) === -1 && document.URL.indexOf( 'https://' ) === -1 && document.URL.indexOf( 'cordova_gebex_ios' ) === -1 ;
var platform='';
var ios;
var android;
var isInHome=0;
var cordova_loaded=0;
if ( app ){
    // PhoneGap application
    debugLog("Application ****************** ");
    
    
} else {
    // Web page
    debugLog("Web Page ****************** ");
}

function debugLog(str) {
    
    //alert(str);
    console.log (str);
    
}
// Handle Cordova Device Ready Event
$$(document).on('deviceready', function() {
                debugLog("Device is ready!");
                
                onDeviceReadyCustom();
                });

//document.addEventListener("deviceready", onDeviceReadyCustom, false);

$(document).ready(function() {
                  debugLog('>>>>> First Javascript on document ready:  app?'+app);
                  
                  
                  
                  
                  if( !app ) {
                  debugLog('>>>>> not app calling onDeviceReadyCustom');
                  
                  onDeviceReadyCustom();
                  }
                  else {
                  
                  /*
                   if (typeof device == 'undefined') 
                   
                   $.loadScript('cordova.js', function(){
                   
                   debugLog("Cordova loaded ****************** ");
                   cordova_loaded=1;
                   //Stuff to do after someScript has loaded
                   // document.addEventListener("deviceready", onDeviceReadyCustom, false);
                   //onDeviceReadyCustom();
                   
                   $.loadScript('js/ActionSheet.js', function(){
                   
                   debugLog("ActionSheet loaded ****************** ");
                   
                   
                   });
                   
                   });*/
                  
                  
                  }
                  });


function onDeviceReadyCustom() {
    debugLog('>>>>>Device Ready app:'+app);
    
    
    if (app) {
        debugLog('>>>>>Device Ready in app:'+app);
        //calendar_tests() ;
        
        //FastClick.attach(document.body);  
        window.onerror = function(message, url, lineNumber) {
            debugLog("Error: "+message+" in "+url+" at line "+lineNumber);
        }
        
        
        window.alert = function (txt) {
            navigator.notification.alert(txt, null, "Uyarı", "Kapat");
        }
        
        debugLog('>>>>>Device Ready in alert and error setup:'+app);
        
        
        platform = device.platform.toLowerCase();
        debugLog(">>>>>Platform ******************:"+platform);
        //initializeStore();
        if (platform=='ios') {
            ios=1;
            debugLog("IOS ****************** ");
            
        }
        if (platform=='android') {
		            
		debugLog("ANDROID  START****************** ");
            
            document.addEventListener("backbutton", function(e){
                                      
                                      var hash = window.location.hash;
                                      debugLog("Android back click from : "+hash+" ?isInHome"+isInHome);
                                      
                                      if(isInHome){
                                      e.preventDefault();
                                      navigator.app.exitApp();
                                      }
                                      else {
                                      //navigator.app.backHistory()
                                      $('#navbar_veli .left a').click();
                                      }
                                      }, false);
            
            android=1;
            debugLog("ANDROID ****************** ");
			
					var permissions = cordova.plugins.permissions;
					function checkPermissionCallback_Phone(status) {
					  if(!status.hasPermission) {
						var errorCallback = function() {
						  debugLog('*****************checkPermissionCallback_Phone permission is not turned on');
						}
					 
						permissions.requestPermission(
						  permissions.READ_PHONE_STATE,
						  function(status) {
							if(!status.hasPermission) errorCallback();
						  },
						  errorCallback);
					  }
					  else {
									  debugLog('*****************checkPermissionCallback_Phone permission is  turned on');

					  }
					}

				function checkPermissionCallback_PROCESS_OUTGOING_CALLS(status) {
							  if(!status.hasPermission) {
								var errorCallback = function() {
								  debugLog('*****************checkPermissionCallback_PROCESS_OUTGOING_CALLS permission is not turned on');
								}
							 
								permissions.requestPermission(
								  permissions.PROCESS_OUTGOING_CALLS,
								  function(status) {
									if(!status.hasPermission) errorCallback();
								  },
								  errorCallback);
							  }
							  else {
											  debugLog('*****************checkPermissionCallback_PROCESS_OUTGOING_CALLS permission is  turned on');

							  }
				}
				function checkPermissionCallback_WRITE_EXTERNAL_STORAGE(status) {
							  if(!status.hasPermission) {
								var errorCallback = function() {
								  debugLog('*****************checkPermissionCallback_WRITE_EXTERNAL_STORAGE permission is not turned on');
								}
							 
								permissions.requestPermission(
								  permissions.WRITE_EXTERNAL_STORAGE,
								  function(status) {
									if(!status.hasPermission) errorCallback();
								  },
								  errorCallback);
							  }
							  else {
											  debugLog('*****************checkPermissionCallback_PROCESS_OUTGOING_CALLS permission is  turned on');

							  }
				}
				function checkPermissionCallback_WRITE_CALENDAR(status) {
							  if(!status.hasPermission) {
								var errorCallback = function() {
								  debugLog('*****************checkPermissionCallback_WRITE_CALENDAR permission is not turned on');
								}
							 
								permissions.requestPermission(
								  permissions.WRITE_CALENDAR,
								  function(status) {
									if(!status.hasPermission) errorCallback();
								  },
								  errorCallback);
							  }
							  else {
											  debugLog('*****************checkPermissionCallback_PROCESS_OUTGOING_CALLS permission is  turned on');

							  }
				}
				//permissions.hasPermission(permissions.READ_PHONE_STATE, checkPermissionCallback_Phone, null);
			 permissions.hasPermission(permissions.PROCESS_OUTGOING_CALLS, checkPermissionCallback_PROCESS_OUTGOING_CALLS, null);
						 permissions.hasPermission(permissions.WRITE_EXTERNAL_STORAGE, checkPermissionCallback_WRITE_EXTERNAL_STORAGE, null);
						 permissions.hasPermission(permissions.WRITE_CALENDAR, checkPermissionCallback_WRITE_CALENDAR, null);


            
        }
        
    }
    else {
        // $('#framework_style1').attr('href','framework7/build/css/framework7.material.css');
        // $('#framework_style2').attr('href','framework7/build/css/framework7.material.colors.css');
        // $('#framework_style3').attr('href','framework7/css/kitchen-sink.css');
        // $('.row #hasta_detay_ic').attr('class','col-100');
        // $('#framework_js1').attr('src','framework7/build/js/framework7.js');
        // $('#framework_js2').attr('src','framework7/js/kitchen-sink.js');
        // Webe girdi...
        // alert('Webe girdi...');
        // debugLog('>>>>>WEB OK');
        
    }
    onLoad();
}


function putValue(key, value, type){
	sharedpreferences.getSharedPreferences("preferance", 'MODE_PRIVATE', onSuccessPut, onErrorPut);
	function onSuccessPut(result){
		debugLog("SHARED putting key("+key+"), value("+value+") success: "+result );
		
		switch(type){
			case "string":
			sharedpreferences.putString(key, value, successhandlePut, errorhandlePut);
			break;
			case "int":
			sharedpreferences.putInt(key, value, successhandlePut, errorhandlePut);
			break;
			case "long":
			sharedpreferences.putLong(key, value, successhandlePut, errorhandlePut);
			break;
			case "boolean":
			sharedpreferences.putBoolean(key, value, successhandlePut, errorhandlePut);
			break;
		}	
	
	}
						
	function onErrorPut(){
		debugLog("onErrorPut.............. ");

	}

	function successhandlePut(){
		debugLog("successhandlePut");
	}
	function errorhandlePut(error){
		debugLog("errorhandlePut error:"+error);
	}
	
	



}

function getValue(key, type ,onSuccessGet){
	/*sharedpreferences.getSharedPreferences("preferance", 'MODE_PRIVATE', onSuccessGet, onErrorget);
	function onSuccessGet(result){
		debugLog("SHARED getting key("+key+") success: "+result );
		
	}
						
	function onErrorget(){
		debugLog("onErrorget.............. ");

	}*/

	function successhandleGet(keyVal){
		debugLog("successhandleGet:"+keyVal);
		onSuccessGet(keyVal);
	}
	function errorhandleGet(error){
		debugLog("errorhandleGet error:"+error);
	}
	debugLog("SHARED getting key("+key+")");

		//var returnStr;
		switch(type){
			case "string":
			 sharedpreferences.getString(key, successhandleGet, errorhandleGet);
			break;
			case "int":
			sharedpreferences.getInt(key, successhandleGet, errorhandleGet);
			break;
			case "long":
			sharedpreferences.getLong(key, successhandleGet, errorhandleGet);
			break;
			case "boolean":
			 sharedpreferences.getBoolean(key, successhandleGet, errorhandleGet);
			break;
		}
		//debugLog("SHARED getting key("+key+") value: "+returnStr );

		//return returnStr;

	
}




function onLoad(){
    
    debugLog("Onload started------------");
    
    var hash = window.location.hash;
    debugLog("Onload hash:"+hash);
    
    if (hash === "#page_home_doktor"){
        
        mesajlar(localStorage.getItem("personelno"));
        div_cagir('#hasta_arama_sayfasi');
        
    }
    else if (hash === "#page_settings"){
        div_cagir('#doktor_login_panel');
    }
    else if (hash === "#page_logout"){
        chooseLogout() ;
    }
    else if (hash === "#page_mesaj_gonder"){
        div_cagir('#hasta_mesaj_gonder');
    }
    else if (hash === "#page_home_siz"){
        div_cagir('#hasta_bilgisi_detay');
        dr_hasta_detay_div_goster_gizle('#hasta_detayi_genel_menu');
    }
    else if (hash === "#page_home_bebek"){
        if(hasta_bebek_data.length>0){
            
            div_cagir('#hasta_bilgisi_detay');
            dr_hasta_detay_div_goster_gizle('#hasta_detay_bebek_menu_div');
        }
        else {
            alert('Bebek bilgileriniz bulunamadı!');
        }
    }
    else if (hash === "#page_tekme"){
        div_cagir('#hasta_detayi_tekme_sayaci');
    }
    else if (hash === "#page_hasta_anamnez"){
        getHastaDetayiAnamez(son_hasta_id);
    }
    else if (hash === "#page_randevu"){
        div_cagir('#doktor_randevular');
        calendar_getir();
    }
    else if (hash === "#page_mesajlar"){
        mesajlar();
    }
    else if (hash === "#page_hasta_ekle"){
        div_cagir('#hasta_ekle_form');
    }
    
    else {
        var isLoggedin =localStorage.getItem("isLoggedin");
        
        if((isLoggedin!='1' && isLoggedin!='null' && isLoggedin!=null && hash!='#hasta_login_panel' && hash!='#doktor_login_panel')){
            console.log ("----- isLoggedin:"+isLoggedin);
            window.location.href = "#login_menu";
            doktor_logout();
            // div_cagir('#login_menu');
			div_cagir('#doktor_login_panel');
            
        }else{
            if(isLoggedin=='1'){
                if(localStorage.getItem("hasta_login")==1){
                    // doktor_hasta_detayini_goster(localStorage.getItem("hasta_giris_telno"),'','', '');
                    hasta_detayini_goster(localStorage.getItem("hasta_giris_telno"),'','', '');
                    div_cagir('#hasta_detay_menu_div');
                    $('#doktor_ayarlar').hide(); 
                }else{
                    if(localStorage.getItem("doktor_ad")!='' && localStorage.getItem("doktor_soyad")!='' && localStorage.getItem("personelno")!=''){
                        //doktor girmiş ise arama sayfasına atalım bir şekilde ekranı yenilemiş
                        
                        /* 
                         div_cagir('#hasta_arama_sayfasi');
                         doktor_bilgilerini_doldur();//Doktor kullanıcı bilgilerini düzenleme sayfasındaki dataları doldurur.
                         $('#doktor_ayarlar').show();
                         mesajlar(localStorage.getItem("personelno"));
                         */
                        doktor_login_post();
                    }
                }
            }
            else {
                doktor_logout();
                // div_cagir('#login_menu');
				div_cagir('#doktor_login_panel');
            }
            
        }
        
    }
    
    //if (app) {
    $('#doktor_ayarlar').hide();
    //}
}
function hide() {
    $('#navbar_veli .right').hide();
    $('#navbar_veli .left').hide();
    isInHome=1;
}
function show_menu() {
    isInHome=1;
    if(localStorage.getItem("isLoggedin")==1){
        if(localStorage.getItem("hasta_login")==1){
            $('#hasta_left_menu').show();
        }else{
            $('#doktor_left_menu').show();
        }
        $('#navbar_veli .right').show();
        $('#navbar_veli .left').show();
    }else{
        hide();
        
    }
    $('#navbar_veli .left').html(right_btn_html);
    $('#navbar_veli .right').html('');
    //
    /*
     var draweritems = [];
     if(localStorage.getItem("hasta_login")==1){
     draweritems.push(["Ana Sayfa","index.html#page_home_hasta","", null]);
     draweritems.push(["Siz","index.html#page_home_siz","", null]);
     draweritems.push(["Bebeğiniz","index.html#page_home_bebek","", null]);
     draweritems.push(["Mesaj Gönder","index.html#page_mesaj_gonder","", null]);
     //draweritems.push(["Anamnez","index.html#page_hasta_anamnez","", null]);
     //draweritems.push(["Tekme Sayacı","index.html#page_tekme","", null]);
     draweritems.push(["Çıkış","index.html#page_logout","", null]);
     
     }else{
     draweritems.push(["Hasta Arama","index.html#page_home_doktor","", null]);
     draweritems.push(["Hasta Kayıt","index.html#page_hasta_ekle","", null]);
     draweritems.push(["Randevular","index.html#page_randevu","", null]);
     draweritems.push(["Mesajlar","index.html#page_mesajlar","", null]);
     draweritems.push(["Ayarlar","index.html#page_settings","", null]);
     draweritems.push(["Çıkış","index.html#page_logout","", null]);
     }
     */
    
    /*    
     hideLeftButton();
     hideRightButton();
     
     setupDrawer(draweritems, "#ffffff");
     show();
     closed for ios-android same*/
    
}

function div_cagir(id){
    
    console.log ('gosterilecek_div:'+id);
    
    //title ve backler
    //if (app) {
    //hideRightButton();
    
    if (id=='#hasta_arama_sayfasi') {
        
        settitle("Hasta Arama");
		
		if (platform=='android') {
		            
						debugLog("HASTA ARAMA ANDROID  SHARED START****************** ");
						var hasta_arayan=getValue("doktor_calling_num","string",successhandleGet);
						function successhandleGet(keyVal){
							debugLog("return successhandleGet:"+keyVal);
							hasta_arayan=keyVal;
							debugLog("***************** hasta_arayan:"+hasta_arayan);
						
							//var doktor_logged_in=getValue("doktor_logged_in","string");
							//debugLog("***************** doktor_logged_in:"+doktor_logged_in);
							if (hasta_arayan!="" && hasta_arayan!="undefined" && hasta_arayan!=null) {
									$('#dr_hasta_ara_tel_no').val(hasta_arayan);
									doktor_hasta_detayini_goster($('#dr_hasta_ara_tel_no').val(), '', '#hasta_arama_sayfasi', '');
									putValue("doktor_calling_num","","string");

							}
							else {
									$('#dr_hasta_ara_tel_no').val(localStorage.getItem("dr_hasta_ara_tel_no"));

							}
							
						}
						
					  
		  }
		  else {
		          $('#dr_hasta_ara_tel_no').val(localStorage.getItem("dr_hasta_ara_tel_no"));

		  }
			  
        show_menu() ;
    }
    else if (id=='#hasta_bilgisi_detay') {
        
        console.log ('hasta detay back div not set');
        
        settitle(son_hasta_adi);
        if(localStorage.getItem("hasta_login")==1){
            
            show_menu() ;
        }
        else {
            setupLeftButton("Back", 'back2.png', function() {
                            div_cagir('#hasta_arama_sayfasi');
                            });
        }
        
        
    }
    else if (id=='#hasta_arama_sonuc') {
        
        
        settitle('Arama Sonuçları'); 
        setupLeftButton("Back", 'back2.png', function() {
                        div_cagir('#hasta_arama_sayfasi');
                        });
        
        
    }
    
    else if (id=='#hasta_ekle_form') {
        
        
        settitle('Hasta Kayıt'); 
        setupLeftButton("Back", 'back2.png', function() {
                        div_cagir('#hasta_arama_sayfasi');
                        });
        
        
    }
    else if (id=='#login_menu') {
        settitle("Giriş");
        hide();
        
    }
	// div_cagir('#doktor_login_panel');
    
    else if (id=='#doktor_login_panel') {
		
        doktor_bilgilerini_doldur();
        settitle("Ayarlar");
        setupLeftButton("Back", 'back2.png', function() {
			div_cagir('#hasta_arama_sayfasi');
		});  
		if(localStorage.getItem("isLoggedin")!=1){
			settitle("Giriş");
			hide();
		}
    }
    else if (id=='#hasta_login_panel') {
        settitle("Merkez");
        setupLeftButton("Back", 'back2.png', function() {
                        doktor_logout();
                        });
    }
    else if (id=='#hasta_login_kod_gonder') {
        settitle("Kayıt");
        setupLeftButton("Back", 'back2.png', function() {
                        div_cagir('#hasta_login_panel');
                        });
    }
    else if (id=='#hasta_login_kodu_dogrula') {
        settitle("Sms Kodunu Doğrula");
        setupLeftButton("Back", 'back2.png', function() {
                        div_cagir('#hasta_login_kod_gonder');
                        });
    }
    else if (id=='#doktor_randevular') {
        settitle("Randevular");
        if (app) {
            //$('#doktor_calendar_icon').hide();
            
            /* setupRightButton("", 'barButton:Organize', function(message, url, lineNumber) {
             debugLog("right buttonnnn");
             doktor_ajanda_suz_ac();
             }
             );
             
             
             showRightButton();*/
            
        }
        
        
        setupLeftButton("Back", 'back2.png', function() {
                        div_cagir('#hasta_arama_sayfasi');
                        });
    } 
    else if (id=='#hasta_randevu_ver') {
        
        setupLeftButton("Back", 'back2.png', function() {
                        div_cagir('#hasta_bilgisi_detay');
                        });
    }
    else if (id=='#doktor_mesaj_listesi') {
        settitle("Mesajlar");
        
        setupLeftButton("Back", 'back2.png', function() {
                        div_cagir('#hasta_arama_sayfasi');
                        });
    }
    else if (id=='#doktor_mesaj_detayi') {
        settitle("Mesaj Detayı");
        
        setupLeftButton("Back", 'back2.png', function() {
                        div_cagir('#doktor_mesaj_listesi');
                        mesajlar();
                        });
    }
    
    //***********   hasta 
    else if (id=='#hasta_detayi_tekme_sayaci') {
        settitle("Tekme Sayacı");
        setupLeftButton("Back", 'back2.png', function() {
                        div_cagir('#hasta_bilgisi_detay');
                        dr_hasta_detay_div_goster_gizle('#hasta_detayi_genel_menu');
                        });
    }
    else if (id=='#hasta_detayi_tansiyon_sayaci') {
        settitle("Tansiyon");
        setupLeftButton("Back", 'back2.png', function() {
                        div_cagir('#hasta_bilgisi_detay');
                        dr_hasta_detay_div_goster_gizle('#hasta_detayi_genel_menu');
                        });
    }
    else if (id=='#hasta_detayi_kilo_sayaci') {
        settitle("Kilo");
        setupLeftButton("Back", 'back2.png', function() {
                        div_cagir('#hasta_bilgisi_detay');
                        dr_hasta_detay_div_goster_gizle('#hasta_detayi_genel_menu');
                        });
    }
    else if (id=='#hasta_mesaj_gonder') {
        settitle("Mesaj Gönder");
        setupLeftButton("Back", 'back2.png', function() {
                        div_cagir('#hasta_bilgisi_detay');
                        dr_hasta_detay_div_goster_gizle('#hasta_detay_menu_div');
                        });
    }
    else if (id=='#ilac_kullanim_detay') {
        settitle(son_hasta_adi + " - İlaç Detayı");
        setupLeftButton("Back", 'back2.png', function() {
			div_cagir('#hasta_bilgisi_detay');
			dr_hasta_detay_div_goster_gizle('#hasta_detayi_ilac_bilgisi')
		});
    }  
    
    //}
    if(id!='#hasta_detay_menu_div' && id!='' && id!='#hasta_bilgisi_detay'){
        arr_count=navigation_history.length; 
        console.log ("nav history length:"+navigation_history.length);
        
        girilmis_mi=0;
        // for (a=0; a<navigation_history.length; a++){
        // hdata=navigation_history[a];
        // if(hdata==id){
        // girilmis_mi=1;
        // break;
        // }
        // }
        if(girilmis_mi==0){
            navigation_history[arr_count]=id;
            // console.log ("added to nav history:"+id);
            // console.log ("nav history length:"+navigation_history.length);
        }
        if(localStorage.getItem("hasta_login")==1){
            geri_title_ayarla_hasta(id);
        }else{
            geri_title_ayarla_doktor(id);
        }
    }
    
    
    nav_history[nav_history.length]=id;
    $('.loading').hide();
    $('#login_menu').hide();
    $('#hasta_randevu_ver').hide();
    $('#hasta_arama_sonuc').hide();
    $('#hasta_login_panel').hide();
    $('#doktor_randevular').hide();
    $('#doktor_saat_kapama').hide();
    $('#hasta_mesaj_gonder').hide();
    $('#doktor_login_panel').hide();
    $('#hasta_bilgisi_detay').hide();
    $('#hasta_arama_sayfasi').hide();
    $('#doktor_mesaj_detayi').hide();
    $('#ilac_kullanim_detay').hide();
    $('#doktor_mesaj_listesi').hide();
    $('#hasta_detay_menu_div').hide();
    $('#hasta_login_kod_gonder').hide();
    $('#hasta_detayi_genel_menu').hide();
    $('#hasta_login_kodu_dogrula').hide();
    $('#hasta_detayi_kilo_sayaci').hide();
    $('#hasta_detayi_tekme_sayaci').hide();
    $('#hasta_detayi_tansiyon_sayaci').hide();
    $('#hasta_ekle_form').hide();
    
    
    if (id=='#hasta_detayi_kilo_sayaci') {
        kilo_datasi_getir(5);//son 5 getirir...
        
        // kilo_datasi_getir();//son kaydı getirir.
    }
    if (id=='#hasta_detayi_tansiyon_sayaci') {
        tansiyon_datasi_getir(5);//son 5 getirir...
        // kilo_datasi_getir();//son kaydı getirir.
    }
    if(id=='#ilac_kullanim_detay'){
        // loadGalleryIlac(true, 'a.ilac_resim','#ilac_kullanim_detay');
    }
    if (id=='#hasta_randevu_ver') {
        var thisDate=new Date();
        var dateString=thisDate.getDate() +"."+(thisDate.getMonth()+1)+"."+thisDate.getFullYear();
        debugLog('Selected converted date: ' + dateString);
        $('#dr_randevu_tarihi').val(dateString);
        getdoktorSaatDoldur();
        
        if (!app) {
            
            $('#dr_randevu_tarihi').attr('readonly',false);
            $('#dr_randevu_tarihi').datetimepicker({
                                                   useCurrent: true,
                                                   minDate:new Date(),
                                                   format:'DD.MM.YYYY',
                                                   autoclose: true,
                                                   }).on('dp.change',function(e){
                                                         getdoktorSaatDoldur();
                                                         });
        }
        else {
            $('#dr_randevu_tarihi').change ( function(e){
                                            console.log ('date changed....');
                                            getdoktorSaatDoldur();
                                            });
            
        }
        /*
         else {
         $('#dr_randevu_tarihi').attr('readonly',true);
         $('#dr_randevu_tarihi').bind('click', function(){
         
         datePicker.show(optionsForDate, function(date) {
         debugLog('Selected date: ' + date);
         var dateString=date.getDate() +"."+(date.getMonth()+1)+"."+date.getFullYear();
         debugLog('Selected converted date: ' + dateString);
         
         $('#dr_randevu_tarihi').val(dateString);
         getdoktorSaatDoldur();
         }
         , function(error) { // Android only
         debugLog('Error: ' + error);
         });
         });
         }*/
        
        
        
        
        
        
        
    }
    
    if(id=='#doktor_saat_kapama'){
        $('#saat_kapama').attr('checked',false);
        
        if (!app) {
            $('#dr_baslangic_tarihi').datetimepicker({
                                                     useCurrent: true,
                                                     minDate:new Date(),
                                                     format:'DD.MM.YYYY',
                                                     autoclose: true,
                                                     }).on('dp.change',function(e){
                                                           
                                                           });
            $('#dr_baslangic_saati').datetimepicker({
                                                    useCurrent: true,
                                                    minDate:new Date(),
                                                    format:'HH:mm',
                                                    autoclose: true,
                                                    }).on('dp.change',function(e){
                                                          
                                                          });
            $('#dr_bitis_tarihi').datetimepicker({
                                                 useCurrent: true,
                                                 minDate:new Date(),
                                                 format:'DD.MM.YYYY',
                                                 autoclose: true,
                                                 }).on('dp.change',function(e){
                                                       
                                                       });
            $('#dr_bitis_saati').datetimepicker({
                                                useCurrent: true,
                                                minDate:new Date(),
                                                format:'HH:mm',
                                                autoclose: true,
                                                }).on('dp.change',function(e){
                                                      
                                                      });
            
        }
        
    }
    if(id=='#doktor_mesaj_detayi'){
        //okundu yap
        loadGallery(true, 'a.thumbnail');
        mesaj_no=$('#okunana_mesaj_id').val();
        if(IsNumeric(mesaj_no)){
            sdata=geturlservice();
            urlService=sdata['urlService'];
            var url = urlService+'mobil_mesaj_okundu.aspx?m='+mesaj_no+'&o=0';//o=0 ise okunmadı yapıyor muş 
            getRequest(url, function(data){
                       
                       });
            $('#msg_liste_table'+mesaj_no+' tr').attr('class','');
            
        }
    }
    
    
    debugLog('>>div_cagir>>>'+id);
    
    $(id).show();
    
    
    if (id=='#hasta_arama_sayfasi') {
        
        if(localStorage.getItem("hasta_login")==1){
            // doktor_hasta_detayini_goster(localStorage.getItem("hasta_giris_telno"),'','', '');
            hasta_detayini_goster(localStorage.getItem("hasta_giris_telno"),'','', '');
            $('#hasta_mesajlar').show();
            
        } else if(localStorage.getItem("isLoggedin")==1){
            $('#hasta_mesajlar').hide();
            
        }
        else {
            
            doktor_logout();
        }
    }
    
}

var son_hasta_adi="";
var son_hasta_id="";
var secildi_text="";
var usecildi_text="";
function setupLeftButton(title, image, thefunction) {
    isInHome=0;
    console.log (">>>>>>>>>>>>>>>> setupLeftButton called :"+thefunction);
    $('#navbar_veli .left').html(left_btn_html);
    $('#navbar_veli .right').html(right_btn_html);
    //$('#navbar_veli .left .back').attr('onclick',thefunction); 
    $('#navbar_veli .left .back').bind( "click", thefunction);
    if(localStorage.getItem("isLoggedin")!=1){
        $('#navbar_veli .left').show();
    }
}	
function settitle(title) {
    console.log (">>>>>>>>>>>>>>>> settitle called :"+title);
    
    $('#navbar_veli .center').html(title);
}

function dr_hasta_detay_div_goster_gizle(gosterilecek_div, hasta_id){
    
    //if (app) {hasta_detayi_ultrason_menu
    console.log ('gosterilecek_hasta sub_div:'+gosterilecek_div);
    if (gosterilecek_div=='#hasta_detayi_alt_blok_ana') {
        settitle(son_hasta_adi);
        //burası artık doktor
        //show_menu() ;
        
        setupLeftButton("Back", 'back2.png', function() {
                        div_cagir('#hasta_arama_sayfasi');
                        });
    }
    else if (gosterilecek_div=='#hasta_detayi_ilac_bilgisi') {
        settitle(son_hasta_adi + " - IUI");
        setupLeftButton("Back", 'back2.png', function() {
			dr_hasta_detay_div_goster_gizle('#hasta_detayi_alt_blok_ana');
		});
    }
    else if (gosterilecek_div=='#hasta_detayi_anamez_bilgisi') {
        settitle(son_hasta_adi + " - Anamnez");
        setupLeftButton("Back", 'back2.png', function() {
                        dr_hasta_detay_div_goster_gizle('#hasta_detayi_alt_blok_ana');
                        });
    }
    else if (gosterilecek_div=='#hasta_detayi_alt_blok_usg_izleme') {
        settitle(son_hasta_adi + " - DET");
        setupLeftButton("Back", 'back2.png', function() {
			dr_hasta_detay_div_goster_gizle('#hasta_detayi_alt_blok_ana');
		});
    }
    else if (gosterilecek_div=='#hasta_detayi_alt_blok_iui_izleme') {
        settitle(son_hasta_adi + " - IUI");
        setupLeftButton("Back", 'back2.png', function() {
			dr_hasta_detay_div_goster_gizle('#hasta_detayi_alt_blok_ana');
		});
    }
    else if (gosterilecek_div=='#hasta_detayi_alt_blok_gebe_izleme') {
        settitle(son_hasta_adi + " - Gebelik");
        setupLeftButton("Back", 'back2.png', function() {
                        dr_hasta_detay_div_goster_gizle('#hasta_detayi_alt_blok_ana');
                        });
    }
    else if (gosterilecek_div=='#hasta_detayi_alt_blok_gebebilgisi') {
        settitle(son_hasta_adi + " - Gebelik");
        setupLeftButton("Back", 'back2.png', function() {
                        dr_hasta_detay_div_goster_gizle('#hasta_detayi_alt_blok_ana');
                        });
    }
    else if (gosterilecek_div=='#hasta_detayi_alt_blok_jinekoloji_izleme') {
        settitle(son_hasta_adi + " - KOH");
        setupLeftButton("Back", 'back2.png', function() {
			dr_hasta_detay_div_goster_gizle('#hasta_detayi_alt_blok_ana');
		});
		if(IsNumeric(hasta_id)){
			koh_list(hasta_id);
		}
    }
    else if (gosterilecek_div=='#hasta_detayi_alt_blok_jinekoloji_bilgisi') {
        settitle(son_hasta_adi + " - KOH");
        setupLeftButton("Back", 'back2.png', function() {
			dr_hasta_detay_div_goster_gizle('#hasta_detayi_alt_blok_jinekoloji_izleme');
		});
    }
    else if (gosterilecek_div=='#hasta_detayi_alt_blok_donmus_bilgisi') {
        settitle(son_hasta_adi + " - Donmuş Bilgisi");
        setupLeftButton("Back", 'back2.png', function() {
			dr_hasta_detay_div_goster_gizle('#hasta_detayi_alt_blok_ana');
		});
    }
    else if (gosterilecek_div=='#hasta_detay_bebek_menu_div') {
        settitle(son_hasta_adi + " - Bebek");
        setupLeftButton("Back", 'back2.png', function() {
                        dr_hasta_detay_div_goster_gizle('#hasta_detay_menu_div')
                        });
    }
    else if (gosterilecek_div=='#hasta_detayi_genel_menu') {
        settitle(son_hasta_adi + " - Siz");
        setupLeftButton("Back", 'back2.png', function() {
                        dr_hasta_detay_div_goster_gizle('#hasta_detay_menu_div')
                        });
    }
    
    else if (gosterilecek_div=='#hasta_detayi_alt_blok_cerrahi_izleme') {
        settitle(son_hasta_adi + " - Cerrahi");
        setupLeftButton("Back", 'back2.png', function() {
                        dr_hasta_detay_div_goster_gizle('#hasta_detayi_genel_menu')
                        });
    } 
    else if (gosterilecek_div=='#hasta_detayi_alt_blok_cerrahi_bilgisi') {
        settitle(son_hasta_adi + " - Cerrahi Detayı");
        setupLeftButton("Back", 'back2.png', function() {
                        dr_hasta_detay_div_goster_gizle('#hasta_detayi_alt_blok_cerrahi_izleme')
                        });
    }  
	
    else if (gosterilecek_div=='#hasta_detayi_ultrason_menu') {
		settitle(son_hasta_adi + " - DET");
		setupLeftButton("Back", 'back2.png', function() {
			// if(localStorage.getItem("hasta_login")==1) {
				// dr_hasta_detay_div_goster_gizle('#hasta_detayi_genel_menu');
				
			// } 
			// else {
				hasta_detayi_ana_menuyu_goster();
			// }  
		});
		if(IsNumeric(hasta_id)){ 
			det_list(hasta_id);
		}
    } 
    else if (gosterilecek_div=='#dr_hasta_detay_randevular') {
        settitle(son_hasta_adi + " - Randevular");
        setupLeftButton("Back", 'back2.png', function() {
                        dr_hasta_detay_div_goster_gizle('#hasta_detayi_genel_menu')
                        });
    } 
    else if (gosterilecek_div=='#dr_hasta_detay_tahlileriniz_menu') {
        settitle(son_hasta_adi + " - Tahlilleriniz");
        setupLeftButton("Back", 'back2.png', function() {
                        dr_hasta_detay_div_goster_gizle('#hasta_detayi_genel_menu')
                        });
    } 
    else {
        if(localStorage.getItem("hasta_login")==1){
            settitle(son_hasta_adi);
        }
        show_menu() ;
    }
    //}
    if(gosterilecek_div!='#hasta_detay_menu_div' && gosterilecek_div!='' && gosterilecek_div!='#hasta_bilgisi_detay'){
        arr_count=navigation_history.length; 
        console.log ("nav sub history length:"+navigation_history.length);
        
        girilmis_mi=0;
        // for (a=0; a<navigation_history.length; a++){
        // hdata=navigation_history[a];
        // if(hdata==gosterilecek_div){
        // girilmis_mi=1;
        // break;
        // }
        // }
        if(girilmis_mi==0){
            navigation_history[arr_count]=gosterilecek_div;
            // console.log ("added sub to nav history:"+gosterilecek_div);
            // console.log ("nav history length:"+navigation_history.length);
            
        }
        if(localStorage.getItem("hasta_login")==1){
            geri_title_ayarla_hasta(gosterilecek_div);
        }else{
            geri_title_ayarla_doktor(gosterilecek_div);
        } 
    } 
    
    nav_history[nav_history.length]=gosterilecek_div;
    $('#hasta_detay_menu_div').hide();
    $('#hasta_detayi_genel_menu').hide();
    $('#hasta_detay_bebek_menu_div').hide();
    $('#hasta_detayi_alt_blok_ana').hide();
    $('#hasta_detayi_ilac_bilgisi').hide();
    $('#hasta_detayi_ultrason_menu').hide();
    $('#hasta_detayi_anamez_bilgisi').hide();
    $('#dr_hasta_detay_tahlileriniz_menu').hide(); 
    
    $('#hasta_detayi_alt_blok_usg_izleme').hide();
    $('#hasta_detayi_alt_blok_jnkl_izleme').hide();
    $('#hasta_detayi_alt_blok_gebe_izleme').hide();
    $('#hasta_detayi_alt_blok_gebebilgisi').hide();    
    $('#hasta_detayi_alt_blok_cerrahi_izleme').hide();
    $('#hasta_detayi_alt_blok_donmus_bilgisi').hide();
    $('#hasta_detayi_alt_blok_cerrahi_bilgisi').hide();
    $('#hasta_detayi_alt_blok_jinekoloji_izleme').hide();
    $('#hasta_detayi_alt_blok_jinekoloji_bilgisi').hide();
	$('#hasta_detayi_alt_blok_iui_izleme').hide();
	
    if(gosterilecek_div=='#hasta_detay_bebek_menu_div'){
        getBebekMenu();
        $('#kadin_gelisim_btn').hide();
    }
    if(localStorage.getItem("hasta_login")==1){
        $('#dr_hasta_detay_randevular').hide();
    }
    if(gosterilecek_div=='#hasta_detayi_genel_menu'){
        $('#kadin_gelisim_btn').show();  
    }else{
        //$('#kadin_gelisim_btn').css('display:','none');
        $('#kadin_gelisim_btn').hide();
    }
	if(gosterilecek_div=='#hasta_detayi_ilac_bilgisi'){
		//Takvime Ekle butonu gösterilsin
		// $('#takvime_aktar_btn').css('display','');
		$('#takvime_aktar_btn').css('display','none');
		//Burada iui Bilgisini çekecez.
		if(IsNumeric(hasta_id)){ 
			iui_list(hasta_id);
		}
	}else{
		$('#takvime_aktar_btn').css('display','none');
	}
    if(gosterilecek_div=='#dr_hasta_detay_tahlileriniz_menu'){
        
        console.log ("picker creating ???????????? ...........1:"+secildi_text);
        if (secildi_text=="") {
            
            $('#input-1').change(function() { 
                                 console.log ("seçilen text1:"+secildi_text);
                                 // if(secildi_text==$('.btn-group .btn-default').attr('title')){ 
                                 if(secildi_text=='İdrar Tahlili'){
                                 
                                 getkanTahliliBilgisi(hasta_id);
                                 }else if(secildi_text=='Kan Tahlili'){
                                 // getkanTahliliBilgisi(hasta_id);
                                 getidrarTahliliBilgisi(hasta_id);
                                 }
                                 // }
                                 secildi_text=$('#dr_hasta_detay_tahlileriniz_menu .btn-group .btn-default').attr('title');
                                 console.log ("seçilen text 1-1:"+secildi_text);
                                 
                                 return false;
                                 });
            
            
            console.log ("picker created ...........11:"+secildi_text);
            
            $('#input-1').checkboxpicker({ 
                                         offLabel: 'Kan Tahlili',
                                         onLabel: 'İdrar Tahlili',
                                         onActiveCls: 'btn-secildi',
                                         offActiveCls: 'btn-secildi'
                                         }); 
            
            secildi_text="Kan Tahlili";
            getkanTahliliBilgisi(hasta_id);
        }
        
        
    }
    // if(gosterilecek_div=='#hasta_detayi_ultrason_menu'){  
        // if (usecildi_text=="") {
            // $('#input-2').change(function() {  
                                 // console.log ("seçilen text2:"+usecildi_text);
                                 
                                 // if(usecildi_text=='JNKL'){ 
									// getGebeUsgBilgisi(hasta_id,1); 
                                 // }else if(usecildi_text=='GEBE'){  
									// getJnklUsgBilgisi(hasta_id,1); 
                                 // } 
                                 // usecildi_text=$('#hasta_detayi_ultrason_menu .btn-group .btn-default').attr('title');
                                 // console.log ("seçilen text 2-1:"+usecildi_text); 
                                 // return false;
                                 // });
            // console.log ("picker creating...........2:"+usecildi_text);
            
            // $('#input-2').checkboxpicker({ 
                                         // offLabel: 'JNKL',
                                         // onLabel: 'GEBE',
                                         // onActiveCls: 'btn-secildi',
                                         // offActiveCls: 'btn-secildi'
                                         // }); 
            // usecildi_text="JNKL";
            // getJnklUsgBilgisi(hasta_id,1); 
        // }
        
    // }
     
     
    if(gosterilecek_div=='#hasta_detayi_ilac_bilgisi'){
        loadGallery(true, 'a.ultrs_linki');
        // alert("heee");
    }
    $(gosterilecek_div).show();
    
    if (gosterilecek_div=='#hasta_detayi_alt_blok_ana' && localStorage.getItem("hasta_login")==1) {
        dr_hasta_detay_div_goster_gizle('#hasta_detayi_genel_menu');
    }
    if(localStorage.getItem("hasta_login")==1) {
        // div_cagir('#hasta_bilgisi_detay');//Diğerlerini gizlesin bir nevi tümünü gizliyoruz...
    }
}

// örnek ************


function yourCallback(button) {
    if (button == 2) {
        dataRequest();
    }
}

function dataRequest() {
    var output = $('#output').text('Loading data...');
    
    $.ajax({
           url: 'http://samcroft.co.uk/demos/updated-load-data-into-phonegap/landmarks.php',
           dataType: 'jsonp',
           jsonp: 'jsoncallback',
           timeout: 5000,
           success: function(data, status){
           output.empty();
           
           $.each(data, function(i,item){
                  var landmark = '<h1>'+item.name+'</h1>'
                  + '<p>'+item.latitude+'<br>'
                  + item.longitude+'</p>';
                  
                  output.append(landmark);
                  });
           },
           error: function(){
           output.text('There was an error loading the data.');
           navigator.notification.confirm(
                                          'Something went wrong. Would you like to retry?',
                                          yourCallback,
                                          'Error',
                                          'No,Yes'
                                          );
           }
           });
}



// *****************
function getRequest(url, callback){ 

    var container = $$('body');
	if (container.children('.progressbar, .progressbar-infinite').length) { 
		container.children('.progressbar, .progressbar-infinite').remove();
		// return; //don't run all this if there is a current progressbar loading  
	}
	myApp.showProgressbar(container, 'multi');   
    var request;
    if (window.XMLHttpRequest){ 
        request = new XMLHttpRequest();
    } else {
        request = new ActiveXObject("Microsoft.XMLHTTP");
    }
	
    request.onreadystatechange = function(){
        console.log('servisten cevap status::'+request.status+';readyState::'+request.readyState); 
        $('#jsonbosmu').val('');
        if (request.readyState == 4 && request.status == 200){ 
			 myApp.hideProgressbar();
            callback(request);
        }else {
            if (request.status != 200 && request.status != 0) {
                alert('Uyarı: Servise bağlanılamadı lütfen daha sonra tekrar deneyin!'); 
            }
        }
    }
    request.timeout = 20000; // Set timeout to 20 seconds (20000 milliseconds)
    request.ontimeout = function () {
        console.log('servisten timeout alındı..... ');
        alert('Uyarı: Servise bağlantı beklendiğinden uzun sürdü. lütfen daha sonra tekrar deneyin!');
		 myApp.hideProgressbar();
        return false;
    };
    request.open("GET", url, true);
    request.send();
     
   
	/*
	$('.loading').show();
    var request;
    if (window.XMLHttpRequest){
        console.log('XMLHttpRequest..... ');
        
        request = new XMLHttpRequest();
    } else {
        console.log('Microsoft.XMLHTTP..... ');
        
        request = new ActiveXObject("Microsoft.XMLHTTP");
    }
    request.onreadystatechange = function(){
        console.log('servisten cevap status::'+request.status+';readyState::'+request.readyState);
        
        $('#jsonbosmu').val('');
        if (request.readyState == 4 && request.status == 200){
            $('.loading').hide();
            callback(request);
        }
        else {
            if (request.status != 200 && request.status != 0) {
                alert('Uyarı: Servise bağlanılamadı lütfen daha sonra tekrar deneyin!');
                
            }
            $('.loading').hide();
        }
    }
    request.timeout = 10000; // Set timeout to 5 seconds (5000 milliseconds)
    request.ontimeout = function () {
        console.log('servisten timeout alındı..... ');
        
        alert('Uyarı: Servise bağlantı beklendiğinden uzun sürdü. lütfen daha sonra tekrar deneyin!');
        $('.loading').hide();
        return false;
    };
    console.log('servis çağırılıyor ::'+url);
    
    request.open("GET", url, true);
    request.send();

	
    
     
     console.log('servis çağırılıyor ::'+url);
     $.ajax({
     url: url,
     dataType: 'jsonp',
     jsonp: 'jsoncallback',
     timeout: 5000,
     success: function(data, status){
     console.log('servisten cevap status::'+status+';data::'+data);
     
     $('#jsonbosmu').val('');
     $('.loading').hide();
     callback(data);
     },
     error: function(){
     alert('Uyarı: Servise bağlantı beklendiğinden uzun sürdü. lütfen daha sonra tekrar deneyin!');
     $('.loading').hide();
     
     }
     });
     */
}

var callbackLogout = function(buttonIndex) {
    setTimeout(function() {
               debugLog('button index clicked: ' + buttonIndex);
               
               if (buttonIndex==1) {
               
               logout_temizle() ;
               }
               
               
               
               });
};

function logout_temizle() {

			if (platform=='android') {
		            
						debugLog("ANDROID  SHARED START logout_temizle****************** ");
						putValue("doktor_logged_in","0","string");
					  
			  }
			  
    localStorage.removeItem("doktor_ad");
    localStorage.removeItem("personelno");
    localStorage.removeItem("isLoggedin");
    localStorage.removeItem("doktor_pass");
    localStorage.removeItem("hasta_login");
    localStorage.removeItem("doktor_soyad");
    localStorage.removeItem("hasta_sms_code");
    //localStorage.removeItem("dr_user_name"); //hatirla
    //localStorage.removeItem("dr_user_servis"); //hatirla
    localStorage.removeItem("hasta_giris_telno");
    localStorage.removeItem("hasta_user_servis");
    localStorage.removeItem("dr_user_hasta_ozeti");
    localStorage.removeItem("dr_user_gebelik_bilgisi");
    localStorage.removeItem("dr_user_randevulari_goster");
    localStorage.removeItem("dr_user_deneme_detay_bilgisi");
    localStorage.removeItem("dr_user_giden_arama_kayit_kontrol");
    localStorage.removeItem("dr_user_gelen_arama_kayit_kontrol");
    /* $('#dr_user_hasta_ozeti').attr('checked', false);
     $('#dr_user_gebelik_bilgisi').attr('checked', false);
     $('#dr_user_randevulari_goster').attr('checked', false);
     $('#dr_user_deneme_detay_bilgisi').attr('checked', false);
     $('#dr_user_gelen_arama_kayit_kontrol').attr('checked', false);
     $('#dr_user_giden_arama_kayit_kontrol').attr('checked', false);
     */
    $('#sol_menu_doktor_adi').html('');
    $('#sol_menu_hasta_adi_soyadi').html('');
    $('#sol_menu_hasta_adi_telefonu').html('');
    //$('#dr_user_name').val(''); //hatirla
    
    $('#dr_user_pass').val('');
    //$('#dr_user_servis').val(''); //hatirla
    $('#login_menu').show();
    $('#doktor_ayarlar').hide();
    // div_cagir('#login_menu');
    div_cagir('#doktor_login_panel');
    
}
function chooseLogout() {
    if (app) {
        var options = {
            'androidTheme' : window.plugins.actionsheet.ANDROID_THEMES.THEME_HOLO_LIGHT,
            'title': 'Tüm bilgiler sıfırlanacaktır?',
            'buttonLabels': ['Bilgileri Sıfırla ve Çık'],
            'addCancelButtonWithLabel': 'İptal',
            'androidEnableCancelButton' : true,
            'winphoneEnableCancelButton' : true,
        };
        window.plugins.actionsheet.show(options, callbackLogout);
    } else {
        doktor_logout();
    }
}
function doktor_logout(){
    // chooseLogout() ;
    logout_temizle();
}
function doktor_bilgilerini_doldur(){
    $('#dr_user_name').val(localStorage.getItem("dr_user_name"));
    $('#dr_user_pass').val(localStorage.getItem("doktor_pass"));
    $('#dr_user_servis').val(localStorage.getItem("dr_user_servis"));
	debugLog("doktor_bilgilerini_doldur platform: "+platform);
	if (platform=="ios") {
		$('#dr_user_gelen_arama_kayit_kontrol_form').hide();
		$('#dr_user_giden_arama_kayit_kontrol_form').hide();

	
	}
	if (localStorage.getItem('dr_user_hasta_ozeti')=="0") { 
			$('#dr_user_hasta_ozeti').attr('checked', false);
		}
		else {
			$('#dr_user_hasta_ozeti').attr('checked', true);
		}
    //$('#dr_user_hasta_ozeti').attr('checked', localStorage.getItem('dr_user_hasta_ozeti') || true);
    
	if (localStorage.getItem('dr_user_gebelik_bilgisi')=="0") { 
			$('#dr_user_gebelik_bilgisi').attr('checked', false);
		}
		else {
			$('#dr_user_gebelik_bilgisi').attr('checked', true);
		}	
	//$('#dr_user_gebelik_bilgisi').attr('checked', localStorage.getItem('dr_user_gebelik_bilgisi') || true);
    
	
	if (localStorage.getItem('dr_user_randevulari_goster')=="0") { 
			$('#dr_user_randevulari_goster').attr('checked', false);
		}
		else {
			$('#dr_user_randevulari_goster').attr('checked', true);
		}	
	
	//$('#dr_user_randevulari_goster').attr('checked', localStorage.getItem('dr_user_randevulari_goster') || true);
    
	if (localStorage.getItem('dr_user_deneme_detay_bilgisi')=="0") { 
			$('#dr_user_deneme_detay_bilgisi').attr('checked', false);
		}
		else {
			$('#dr_user_deneme_detay_bilgisi').attr('checked', true);
		}	
	//$('#dr_user_deneme_detay_bilgisi').attr('checked', localStorage.getItem('dr_user_deneme_detay_bilgisi') || true);
	
	
		if (localStorage.getItem('dr_user_gelen_arama_kayit_kontrol')=="0") { 
			$('#dr_user_gelen_arama_kayit_kontrol').attr('checked', false);
		}
		else {
			$('#dr_user_gelen_arama_kayit_kontrol').attr('checked', true);
		}	

	
		if (localStorage.getItem('dr_user_giden_arama_kayit_kontrol')=="0") { 
			$('#dr_user_giden_arama_kayit_kontrol').attr('checked', false);
		}
		else {
			$('#dr_user_giden_arama_kayit_kontrol').attr('checked', true);
		}	
    
   
    //div_cagir('#hasta_arama_sayfasi');
}
function doktor_login_post(){
    
    console.log ("doktor_login_post başlıyor.....");
    
    
    // $('#doktor_button_kayit').prop("disabled", true);
    if($('#dr_user_servis').val()=='' || $('#dr_user_name').val()=='' || $('#dr_user_pass').val()==''){
        //auto login için - ad soyad retry login...
        doktor_bilgilerini_doldur();
        console.log ("doktor datası doluyor..."+localStorage.getItem("dr_user_servis"));
        if($('#dr_user_servis').val()=='' || $('#dr_user_name').val()=='' || $('#dr_user_pass').val()==''){
            alert("Lüften bilgileriniz kontrol ediniz!");
            $('#dr_user_name').focus();
            $('#doktor_button_kayit').prop("disabled", false);
            return false;
        }
    }
    // Burada global değişkendeki urlServices kullanılacak
    localStorage.setItem("dr_user_servis",$('#dr_user_servis').val());
    sdata=geturlservice();
    urlService=sdata['urlService'];
    
    console.log ("doktor_login_post::"+urlService);
    if (platform=='android') { putValue("urlService",urlService,"string"); }
	
    var url = urlService+'mobil_login.aspx?u='+$('#dr_user_name').val()+'&p='+$('#dr_user_pass').val();
    getRequest(url, function(data){
               if(data.responseText==''){
               alert('Kullanıcı adı ve/veya şifre yanlış!');
               $('#dr_user_name').focus();
               doktor_logout();
               return false;
               }else{
               var data = JSON.parse(data.responseText);
			   
			   
			  
			   
               localStorage.setItem("isLoggedin","1");
               
               localStorage.setItem("doktor_pass",$('#dr_user_pass').val());
               localStorage.setItem("dr_user_name",$('#dr_user_name').val());
               localStorage.setItem("doktor_ad",data['liste']['Ad']);
               localStorage.setItem("doktor_soyad",data['liste']['Soyad']);
               $('#sol_menu_doktor_adi').html(data['liste']['Ad']+' '+data['liste']['Soyad']);
               localStorage.setItem("personelno",data['liste']['PersonelNo']);
               $('#dr_user_servis').val(localStorage.getItem("dr_user_servis"));
               $('#dr_user_pass').val(localStorage.getItem("doktor_pass"));
               $('#dr_user_name').val(localStorage.getItem("doktor_ad"));
			   
			   if (platform=='android') {
		            
						debugLog("ANDROID  SHARED START doktor login****************** ");
						putValue("doktor_logged_in",data['liste']['PersonelNo'],"string");
						
						
						

			  }
			   
               if($('#dr_user_gebelik_bilgisi').is(':checked')==true){
               localStorage.setItem("dr_user_gebelik_bilgisi",1);
               $('#dr_user_gebelik_bilgisi').attr('checked', true);
               }else{
               localStorage.setItem("dr_user_gebelik_bilgisi",0);
               $('#dr_user_gebelik_bilgisi').attr('checked', false);
               }
               if($('#dr_user_deneme_detay_bilgisi').is(':checked')==true){
               localStorage.setItem("dr_user_deneme_detay_bilgisi",1);
               $('#dr_user_deneme_detay_bilgisi').attr('checked', true);
               }else{
               localStorage.setItem("dr_user_deneme_detay_bilgisi",0);
               $('#dr_user_deneme_detay_bilgisi').attr('checked', false);
               }
               if($('#dr_user_hasta_ozeti').is(':checked')==true){
               localStorage.setItem("dr_user_hasta_ozeti",1);
               $('#dr_user_hasta_ozeti').attr('checked', true);
               }else{
               localStorage.setItem("dr_user_hasta_ozeti",0);
               $('#dr_user_hasta_ozeti').attr('checked', false);
               }
               if($('#dr_user_randevulari_goster').is(':checked')==true){
               localStorage.setItem("dr_user_randevulari_goster",1);
               $('#dr_user_randevulari_goster').attr('checked', true);
               }else{
               localStorage.setItem("dr_user_randevulari_goster",0);
               $('#dr_user_randevulari_goster').attr('checked', false);
               }
               if($('#dr_user_gelen_arama_kayit_kontrol').is(':checked')==true){
					localStorage.setItem("dr_user_gelen_arama_kayit_kontrol",1);
					if (platform=='android') {		            
						debugLog("ANDROID  SHARED START dr_user_gelen_arama_kayit_kontrol 1****************** ");
						putValue("dr_user_gelen_arama_kayit_kontrol","1","string");
					}
					$('#dr_user_gelen_arama_kayit_kontrol').attr('checked', true);
               }else{
					localStorage.setItem("dr_user_gelen_arama_kayit_kontrol",0);
					$('#dr_user_gelen_arama_kayit_kontrol').attr('checked', false);
					if (platform=='android') {		            
						debugLog("ANDROID  SHARED START dr_user_gelen_arama_kayit_kontrol 0****************** ");
						putValue("dr_user_gelen_arama_kayit_kontrol","0","string");
					}
               }
               if($('#dr_user_giden_arama_kayit_kontrol').is(':checked')==true){
					localStorage.setItem("dr_user_giden_arama_kayit_kontrol",1);
					$('#dr_user_giden_arama_kayit_kontrol').attr('checked', true);
					if (platform=='android') {		            
						debugLog("ANDROID  SHARED START dr_user_giden_arama_kayit_kontrol 1****************** ");
						putValue("dr_user_giden_arama_kayit_kontrol","1","string");
					}
               }else{
					localStorage.setItem("dr_user_giden_arama_kayit_kontrol",0);
					$('#dr_user_giden_arama_kayit_kontrol').attr('checked', false);
					if (platform=='android') {		            
						debugLog("ANDROID  SHARED START dr_user_giden_arama_kayit_kontrol 0****************** ");
						putValue("dr_user_giden_arama_kayit_kontrol","0","string");
					}
               }
               mesajlar(data['liste']['PersonelNo']);
				div_cagir('#hasta_arama_sayfasi');
               }
               });
}
function inbox_temizle(input_id){
    $(input_id).val('');
    $(input_id+'_remove').remove('');
}
function mail_at_form(hasta_id,tip){
    $('#mail_form #h').val(hasta_id)
    $('#mail_form #tip').val(tip)
    $('#mail_form').modal('show')
}
function checkMail(strMail){
    var x = strMail;
    var filter  = /^([a-zA-Z0-9_\.\-])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/;
    if (filter.test(x)){
        return true;
    }else{
        return false;
    }
} 
function timeConverter(UNIX_timestamp){
    var unixTimestamp = moment(UNIX_timestamp, 'DD.MM.YYYY HH:mm').unix();
    var a = new Date(unixTimestamp * 1000);
    var months = ['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
    var year = a.getFullYear();
    var month = months[a.getMonth()];
    var date = a.getDate();
    var hour = a.getHours();
    var min = a.getMinutes();
    var sec = a.getSeconds();
    // var time = date + ' ' + month + ' ' + year + ' ' + hour + ':' + min + ':' + sec ;
    var time = date + ' ' + month + ' ' + year
    if(hour>0){
        time+= ' ' + hour;
    }
    if(min>0){
        time+= 'veli2nokta' + min;
    }
    time=time.replace('veli2nokta',' ');
    return time;
}
function video_ac(count,tarih){
    var myVideo = document.getElementById('ilac_video_player_'+count+'_'+tarih);
    if($('#video_satir_'+count+'_'+tarih).css('display')=='none'){
        $('#video_satir_'+count+'_'+tarih).css('display','');//Video gösteriliyor
        myVideo.pause();
    }else{
        $('#video_satir_'+count+'_'+tarih).css('display','none');//Video gösteriliyor
        myVideo.play();
    }
}
// Rh Uyuşmazlığının yanıp sönmesi
// setInterval(function(){ 
// if($('#rs_uyusmaszligi_yanan_sonen').css("display")=='none'){
// $('#rs_uyusmaszligi_yanan_sonen').css("display","");
// }else{
// $('#rs_uyusmaszligi_yanan_sonen').css("display","none");
// }
// }, 1000);
function geri_title_ayarla_hasta(current_div){
    /*
     if(current_div=='#hasta_detay_menu_div'){
     //Hasta Ana SAyfası
     $('#navbar_veli .left').hide();
     $('#navbar_veli .center').html('TUPBEBEX');
     }else{
     title='';
     div_cagir_functionu=0
     if(current_div=='#hasta_detayi_genel_menu'){//dr_hasta_detay_div_goster_gizle functionu içi
     title='SİZ'; 
     div_cagir('#hasta_bilgisi_detay');
     }else if(current_div=='#hasta_detayi_kilo_sayaci'){//div_cagir functionu içi
     title='KİLO SAYACI';
     // div_cagir_functionu=1
     }else if(current_div=='#hasta_detayi_tansiyon_sayaci'){//div_cagir functionu içi
     // div_cagir_functionu=1
     title='TANSİYON SAYACI';
     }else if(current_div=='#hasta_detayi_ultrason_menu'){//dr_hasta_detay_div_goster_gizle functionu içi
     title='ULTRASON BİLGİLERİNİZ';
     div_cagir('#hasta_bilgisi_detay');
     }else if(current_div=='#hasta_detayi_tekme_sayaci'){//div_cagir functionu içi
     title='TEKME SAYACI';
     // div_cagir_functionu=1
     }else if(current_div=='#hasta_detay_bebek_menu_div'){//dr_hasta_detay_div_goster_gizle functionu içi
     title='BEBEĞİNİZ';
     div_cagir('#hasta_bilgisi_detay');
     }else if(current_div=='#hasta_detayi_anamez_bilgisi'){//dr_hasta_detay_div_goster_gizle functionu içi
     title='ANAMNEZ BİLGİLERİNİZ';
     div_cagir('#hasta_bilgisi_detay');
     }else if(current_div=='#hasta_detayi_alt_blok_jinekoloji_izleme'){//dr_hasta_detay_div_goster_gizle functionu içi
     title='JİNEKOLOJİ';
     div_cagir('#hasta_bilgisi_detay');
     }else if(current_div=='#hasta_detayi_alt_blok_gebebilgisi'){//dr_hasta_detay_div_goster_gizle functionu içi
     title='GEBELİK BİLGİSİ';
     div_cagir('#hasta_bilgisi_detay');
     }else if(current_div=='#hasta_detayi_alt_blok_cerrahi_izleme'){//dr_hasta_detay_div_goster_gizle functionu içi
     title='CERRAHİ';
     div_cagir('#hasta_bilgisi_detay');
     }else if(current_div=='#hasta_detayi_ilac_bilgisi'){//dr_hasta_detay_div_goster_gizle functionu içi 
     title='İLAÇ TAKVİMİ';
     
     if($('#ilac_kullanimi_gosteriliyor').length>0){
     title='İLAÇ KULLANIMI DETAYI';
     }
     div_cagir('#hasta_bilgisi_detay');
     }else if(current_div=='#dr_hasta_detay_randevular'){//dr_hasta_detay_div_goster_gizle functionu içi 
     title='RANDEVULAR';
     div_cagir('#hasta_bilgisi_detay');
     }else if(current_div=='#dr_hasta_detay_tahlileriniz_menu'){//dr_hasta_detay_div_goster_gizle functionu içi 
     title='TAHLİLLERİNİZ';
     div_cagir('#hasta_bilgisi_detay');
     } 
     // if(current_div!='#hasta_detayi_genel_menu'){
     $('#navbar_veli .left').show();
     debugLog('>h>>'+navigation_history+'>count>'+navigation_history.length);
     geri=navigation_history.length-2;
     console.log ("nav history geri sayı:"+geri);
     console.log ("nav history geri detect:"+navigation_history[geri]);
     functionu='dr_hasta_detay_div_goster_gizle(\''+navigation_history[geri]+'\')';
     if(div_cagir_functionu==1){
     functionu='div_cagir(\''+navigation_history[geri]+'\')';
     } 
     $('#navbar_veli .left').html(left_btn_html);
     $('#navbar_veli .right').html(right_btn_html);
     $('#navbar_veli .left .back').attr('onclick',functionu);
     $('#navbar_veli .center').html(title);
     if($('#navbar_veli .center').html()=='SİZ' || $('#navbar_veli .center').html()=='BEBEĞİNİZ'){
     $('#navbar_veli .left .back').attr('onclick','hasta_detayi_ana_menuyu_goster();');
     } 
     
     }
     */
}
function geri_title_ayarla_doktor(current_div){
    
    /*
     if(current_div=='#login_menu'){
     //Hasta Ana SAyfası
     $('#navbar_veli .left').hide();
     $('#navbar_veli .center').html('GEBEX');
     }else{
     title='';
     div_cagir_functionu=1;
     // alert(current_div);
     if(current_div=='#doktor_login_panel'){
     title='Gebex Doktor Girişi';// Daha giriş yapmadı
     }else if(current_div=='#hasta_arama_sayfasi'){
     title='Gebex Hasta Arama'; 
     }else if(current_div=='#hasta_ekle_form'){
     title='Gebex Hasta Ekle'; 
     }else if(current_div=='#doktor_mesaj_listesi'){
     title='Mesajlar'; 
     }else if(current_div=='#doktor_mesaj_detayi'){
     title='Mesaj Detayları'; 
     }else if(current_div=='#doktor_randevular'){
     title='Randevular'; 
     }else if(current_div=='#hasta_arama_sonuc'){
     title='Hasta Arama Sonuçları'; 
     }else if(current_div=='#hasta_bilgisi_detay'){
     title='Hasta Detayı'; 
     }else if(current_div=='#hasta_detayi_alt_blok_gebebilgisi'){
     title='Gebelik Bilgisi'; 
     }else if(current_div=='#hasta_detayi_alt_blok_gebe_izleme'){
     title='Gebelik İzleme'; 
     }else if(current_div=='#hasta_detayi_alt_blok_jinekoloji_izleme'){
     title='Jinekoloji İzleme'; 
     }else if(current_div=='#hasta_detayi_alt_blok_jinekoloji_bilgisi'){
     title='Jinekoloji Bilgisi'; 
     }else if(current_div=='#hasta_detayi_ultrason_menu'){
     title='Ultrason Bilgisi'; 
     }else if(current_div=='#hasta_detayi_ilac_bilgisi'){
     title='İlaç Kullanımı'; 
     }else if(current_div=='#ilac_kullanim_detay'){
     title='İlaç Kullanım Detayı'; 
     }else if(current_div=='#hasta_detayi_anamez_bilgisi'){
     title='Anamnez Bilgisi'; 
     }else if(current_div=='#doktor_saat_kapama'){
     title='Saat Kapama'; 
     }
     // if(current_div=='##doktor_login_panel'){//dr_hasta_detay_div_goster_gizle functionu içi
     // title='SİZ'; 
     // div_cagir('#hasta_bilgisi_detay');
     // }else if(current_div=='#hasta_detayi_kilo_sayaci'){//div_cagir functionu içi
     // title='KİLO SAYACI';
     // div_cagir_functionu=1
     // }else if(current_div=='#hasta_detayi_tansiyon_sayaci'){//div_cagir functionu içi
     // div_cagir_functionu=1
     // title='TANSİYON SAYACI';
     // }else if(current_div=='#hasta_detayi_ultrason_menu'){//dr_hasta_detay_div_goster_gizle functionu içi
     // title='ULTRASON BİLGİLERİNİZ';
     // div_cagir('#hasta_bilgisi_detay');
     // }else if(current_div=='#hasta_detayi_tekme_sayaci'){//div_cagir functionu içi
     // title='TEKME SAYACI';
     // div_cagir_functionu=1
     // }else if(current_div=='#hasta_detay_bebek_menu_div'){//dr_hasta_detay_div_goster_gizle functionu içi
     // title='BEBEĞİNİZ';
     // div_cagir('#hasta_bilgisi_detay');
     // }else if(current_div=='#hasta_detayi_anamez_bilgisi'){//dr_hasta_detay_div_goster_gizle functionu içi
     // title='ANAMNEZ BİLGİLERİNİZ';
     // div_cagir('#hasta_bilgisi_detay');
     // }else if(current_div=='#hasta_detayi_alt_blok_jinekoloji_izleme'){//dr_hasta_detay_div_goster_gizle functionu içi
     // title='JİNEKOLOJİ';
     // div_cagir('#hasta_bilgisi_detay');
     // }else if(current_div=='#hasta_detayi_alt_blok_gebebilgisi'){//dr_hasta_detay_div_goster_gizle functionu içi
     // title='GEBELİK BİLGİSİ';
     // div_cagir('#hasta_bilgisi_detay');
     // }else if(current_div=='#hasta_detayi_alt_blok_cerrahi_izleme'){//dr_hasta_detay_div_goster_gizle functionu içi
     // title='CERRAHİ';
     // div_cagir('#hasta_bilgisi_detay');
     // }else if(current_div=='#hasta_detayi_ilac_bilgisi'){//dr_hasta_detay_div_goster_gizle functionu içi 
     // title='İLAÇ TAKVİMİ';
     
     // if($('#ilac_kullanimi_gosteriliyor').length>0){
     // title='İLAÇ KULLANIMI DETAYI';
     // }
     // div_cagir('#hasta_bilgisi_detay');
     // }else if(current_div=='#dr_hasta_detay_randevular'){//dr_hasta_detay_div_goster_gizle functionu içi 
     // title='RANDEVULAR';
     // div_cagir('#hasta_bilgisi_detay');
     // }else if(current_div=='#dr_hasta_detay_tahlileriniz_menu'){//dr_hasta_detay_div_goster_gizle functionu içi 
     // title='TAHLİLLERİNİZ';
     // div_cagir('#hasta_bilgisi_detay');
     // } 
     // if(current_div!='#hasta_detayi_genel_menu'){
     $('#navbar_veli .left').show();
     debugLog('>h>>'+navigation_history+'>count>'+navigation_history.length);
     geri=navigation_history.length-2;
     console.log ("nav history geri sayı:"+geri);
     console.log ("nav history geri detect:"+navigation_history[geri]);
     functionu='dr_hasta_detay_div_goster_gizle(\''+navigation_history[geri]+'\')';
     if(div_cagir_functionu==1){
     functionu='div_cagir(\''+navigation_history[geri]+'\')';
     } 
     $('#navbar_veli .left').html(left_btn_html);
     $('#navbar_veli .right').html(right_btn_html);
     $('#navbar_veli .left .back').attr('onclick',functionu);
     $('#navbar_veli .center').html(title);
     if($('#navbar_veli .center').html()=='SİZ' || $('#navbar_veli .center').html()=='BEBEĞİNİZ'){
     $('#navbar_veli .left .back').attr('onclick','hasta_detayi_ana_menuyu_goster();');
     } 
     
     }
     */
}
function hasta_detayi_ana_menuyu_goster(){
    if(localStorage.getItem("hasta_login")==1) {
        div_cagir('#hasta_bilgisi_detay');
        dr_hasta_detay_div_goster_gizle('#hasta_detay_menu_div');
    }
    else {//doktor
        div_cagir('#hasta_bilgisi_detay');
        dr_hasta_detay_div_goster_gizle('#hasta_detayi_alt_blok_ana');
    }
    
    
}
/*Tarih Functionları başlangıç*/
function addZero(i) {
    if (i < 10) {
        i = "0" + i;
    }
    return i;
}
function getnow(){  
	var t = new Date();   
	var d = new Date().format('Y-m-d'); 
	// var h = addZero(t.getHours());
	// var m = addZero(t.getMinutes());
	// var s = addZero(t.getSeconds());
	var h = t.gethours();
	var m = t.getminutes();
	var s = t.getseconds();
	return d+' '+h+":"+m+":"+s;
 
}
function getdate(f){   
	if(f==1){	
		var d = new Date().format('d-m-Y'); 
	}else{
		var d = new Date().format('Y-m-d'); 
	} 
	return d;
 
}
function ComparaDate(startdate,enddate){ 
	var sdate = startdate;
	var sdate = sdate.replace(".", "-"); 
	var edate = enddate;
	var edate = edate.replace(".", "-"); 
	sdate=sdate.split('-');
	edate=edate.split('-');
	
	var D1 = new Date(sdate[2],sdate[1],sdate[0]);
	var D2 = new Date(edate[2],edate[1],edate[0]);
	// if(D1==D2){
		// return true;
	// }
	console.log('sdate>'+D1.getTime()+'>edate>'+D2.getTime());
	console.log('startdate>'+startdate+'>enddate>'+enddate);
	if(D2.getTime() < D1.getTime()){
		return true;
	}else{
		return false;
	}
}
/*Tarih Functionları başlangıç*/

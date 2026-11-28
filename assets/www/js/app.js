var site_url = "http://demo.gebex.net/";
var isLoggedin = localStorage.getItem("isLoggedin");
var doktor_ad = localStorage.getItem("doktor_ad");
var urlService = "http://demo.gebex.net/";
var urlServiceImg = "http://demo.gebex.net/Resources/";

var right_btn_html = $('#navbar_veli .right').html();
var left_btn_html = $('#navbar_veli .left').html();

var hash = window.location.hash;
var gebelikdata = '';
var jinekolojidata = '';
var usgdata = '';
var ilactakvimidata = '';
var personel_listesidata = '';
var mesajlar_data = '';
var cerrahidata = '';
var kan_tahlili_data = '';
var idrar_tahlili_data = '';
var hasta_bilgileri_data = '';
var hasta_bebek_data = '';
var jusgdata = '';
var denemelerdata = ''; 


$('body').on('hidden.bs.modal', '.modal', function (event) {
	$(this).removeData('bs.modal');
});

$('#hasta_button_giris').bind('click', function () {
	// window.location.href = "#hasta_login_panel";
});
$('#dr_randevu_liste_btn').bind('click', function () {
	div_cagir('#doktor_randevular');
	calendar_getir();
	
});


function ilac_div_bosalt() {
	$('#hasta_detayi_ilac_bilgisi .row #gunluk_ilaclar').html('');
}
/*Hastalar için Başlangıç*/
$('#tekme_sayaci_count_input').val(0);
$('#tekme-sayaci-arti-button').bind('click', function () {
	var tekme_count = parseInt($('#tekme_sayaci_count').val());
	if (!IsNumeric(tekme_count)) {
		tekme_count = 0;
	}
	tekme_count++;
	$('#tekme_sayaci_count').val('');
	$('#tekme_sayaci_count').val(tekme_count);
});
$('#tekme-sayaci-eksi-button').bind('click', function () {
	var tekme_count = parseInt($('#tekme_sayaci_count').val());

	if (!IsNumeric(tekme_count)) {
		tekme_count = 0;
	}
	if (tekme_count > 0) {
		tekme_count--;
	}
	$('#tekme_sayaci_count').val('');
	$('#tekme_sayaci_count').val(tekme_count);
});
$('#hasta_button_giris').bind('click', function () {
	div_cagir('#hasta_login_panel');
	hasta_merkez_cagir();
});
$('#hasta_tekme_sayaci_gonder').bind('click', function () {
	sdata = geturlservice();
	urlService = sdata['urlService'];
	tekme_count = parseInt($('#tekme_sayaci_count').val());
	if (!IsNumeric(tekme_count)) {
		tekme_count = 0;
	}
	if (tekme_count == 0) {
		alert('Lütfen tekme sayısı belirtiniz.');
		return false;
	}
	var url = urlService + 'mobil_tekme_sayac.aspx?h=' + $('#hasta_id').val() + '&t=' + $('#tekme_sayaci_count').val();
	getRequest(url, function (data) {
		var data = JSON.parse(data.responseText);
		if (data.responseText == '') {
			alert('Web serviste bir sorun oluştu daha sonra tekrar deneyim!');
			return false;
		} else {
			if (data['liste']['Sonuc'] == 1) {
				hasta_detayini_goster(localStorage.getItem("hasta_giris_telno"), '', '', '');
				$('#tekme_sayaci_count').val(0);
			}
			alert(data['liste']['Bildirim']);
			return false;
		}

	});
});
$('#kilo-sayaci-arti-button').bind('click', function () {
	var kilo_count = parseFloat($('#kilo_sayaci_count').val());
	if (!IsNumeric(kilo_count)) {
		kilo_count = 0;
		// console.log('kilo_count<'+kilo_count);
	}
	kilo_count = kilo_count + parseFloat("0.5");
	//kilo_count++;
	// console.log('kilo_count>'+kilo_count);
	$('#kilo_sayaci_count').val('');
	$('#kilo_sayaci_count').val(kilo_count);
});
$('#kilo-sayaci-eksi-button').bind('click', function () {
	var kilo_count = parseFloat($('#kilo_sayaci_count').val());
	if (!IsNumeric(kilo_count)) {
		kilo_count = 0;
	}
	if (kilo_count > 0) {
		kilo_count = kilo_count - parseFloat("0.5");
		//kilo_count--;
	}
	$('#kilo_sayaci_count').val('');
	$('#kilo_sayaci_count').val(kilo_count);
});
$('#kilo_sayaci_gonder').bind('click', function () {
	sdata = geturlservice();
	urlService = sdata['urlService'];
	kilo_count = parseFloat($('#kilo_sayaci_count').val());
	if (!IsNumeric(kilo_count)) {
		kilo_count = 0;
	}
	if (kilo_count == 0) {
		alert('Lütfen kilo belirtiniz!');
		return false;
	}
	var url = urlService + 'mobil_kilo_sayac.aspx?h=' + $('#hasta_id').val() + '&k=' + kilo_count * 1000;
	getRequest(url, function (data) {
		var data = JSON.parse(data.responseText);
		if (data.responseText == '') {
			alert('Web serviste bir sorun oluştu daha sonra tekrar deneyim!');
			return false;
		} else {
			if (data['liste']['Sonuc'] == 1) {
				$('#kilo_sayaci_count').val(60);
				kilo_datasi_getir('hepsi');
			}
			alert(data['liste']['Bildirim']);
			return false;
		}

	});
})
$('#tansiyon_sayaci_gonder').bind('click', function () {
	sdata = geturlservice();
	urlService = sdata['urlService'];
	b_tansiyon = parseInt($('#tb').val());
	k_tansiyon = parseInt($('#tk').val());
	if (!IsNumeric(b_tansiyon)) {
		b_tansiyon = 0;
	}
	if (!IsNumeric(k_tansiyon)) {
		k_tansiyon = 0;
	}
	if (b_tansiyon == 0) {
		alert('Lütfen büyük tansiyon değeri belirtiniz!');
		$('#tb').focus();
		return false;
	}
	if (k_tansiyon == 0) {
		alert('Lütfen küçük tansiyon değeri belirtiniz.!');
		$('#tb').focus();
		return false;
	}
	var url = urlService + 'mobil_tansiyon_sayac.aspx?h=' + $('#hasta_id').val() + '&tb=' + b_tansiyon + '&tk=' + k_tansiyon;
	getRequest(url, function (data) {
		var data = JSON.parse(data.responseText);
		if (data.responseText == '') {
			alert('Web serviste bir sorun oluştu daha sonra tekrar deneyim!');
			return false;
		} else {
			if (data['liste']['Sonuc'] == 1) {
				$('#tb').val(12);
				$('#tk').val(9);
				tansiyon_datasi_getir('hepsi');
			}
			alert(data['liste']['Bildirim']);
			return false;
		}

	});
})
$('#hasta_button_kodu_dogrula').bind('click', function () {
	sdata = geturlservice();
	urlService = sdata['urlService'];
	// mobil_login_sms_kontrol.aspx?t=5324005060&c=1234
	if ($('#hasta_sms_code').val() == '') {
		alert("Gerçerli bir kod giriniz!");
	} else {
		var url = urlService + 'mobil_login_sms_kontrol.aspx?t=' + localStorage.getItem("hasta_giris_telno") + '&c=' + $('#hasta_sms_code').val();
		getRequest(url, function (data) {
			var data = JSON.parse(data.responseText);
			if (data['sonuc']['Basarili'] == 1) {
				$('#hasta_sms_code').val('');
				hasta_detayini_goster(localStorage.getItem("hasta_giris_telno"), '', '', '');
				localStorage.setItem("hasta_sms_code", $('#hasta_sms_code').val());
				localStorage.setItem("hasta_login", 1);
				localStorage.setItem("isLoggedin", 1);

			} else {
				alert("Lütfen telefon numaranıza gönderilen kodu giriniz!");
				$('#hasta_sms_code').focus();
				return false;
			}
		});
	}
});
$('#hasta_button_kod_gonder').bind('click', function () {
	sdata = geturlservice();
	urlService = sdata['urlService'];
	console.log('url urlService:' + urlService);

	if ($('#hasta_giris_telno').val().length != 10) {
		alert("Lütfen 10 Haneli Telefon Numaranızı Girin!");
		$('#hasta_giris_telno').focus();
		return false;
	} else {
		var url = urlService + 'mobil_login_sms_gonder.aspx?t=' + $('#hasta_giris_telno').val();
		console.log('url for kod:' + url);
		getRequest(url, function (data) {
			if (data.responseText == '') {
				alert('Bu numaraya ait kullanıcı bulunamadı!');
				$('#hasta_giris_telno').focus();
				return false;
			} else {

				console.log('response for kod:' + data.responseText);
				var data = JSON.parse(data.responseText);
				localStorage.setItem("hasta_giris_telno", $('#hasta_giris_telno').val());
				$('#hasta_giris_telno').val('');
				div_cagir('#hasta_login_kodu_dogrula');
			}
		});
	}
});
$('#hasta_button_kodu_iptal').bind('click', function () {
	$('#hasta_giris_telno').val('');
	$('#hasta_sms_code').val('');
	localStorage.removeItem("hasta_giris_telno");
	div_cagir('#hasta_login_kod_gonder');

});

function hasta_merkez_cagir() {
	sdata = geturlservice();
	urlService = sdata['urlService'];
	var url = urlService + 'mobil_merkez_liste.aspx?';
	htmlstr = '';
	getRequest(url, function (data) {
		var data = JSON.parse(data.responseText);
		merkezler_data = data.responseText;
		if (data['liste']['merkezler'].length == 0) {
			alert('Merkez bilgisi alınamadı!');
			div_cagir('#login_menu');
			return false;
		} else {
			htmlstr += '<ul>';
			for (a = 0; a < data['liste']['merkezler'].length; a++) {
				mdata = data['liste']['merkezler'][a];
				htmlstr += '<li>';
				htmlstr += '<a onclick="hasta_login_giris_ekrani(\'' + mdata['MerkezUrl'] + '\')">' + mdata['MerkezAd'] + '</a>';
				htmlstr += '</li>';
			}
			htmlstr += '</ul>';
		}
		$('#merkez_secimi_satir').html(htmlstr);
	});
}

function hasta_login_giris_ekrani(MerkezUrl) {
	div_cagir('#hasta_login_kod_gonder');
	$('#hasta_giris_url').val(MerkezUrl);
	localStorage.setItem("hasta_user_servis", MerkezUrl);
	return false;
}

function mesaj_gonder() {
	if ($('#mesaj_konusu').val() == '') {
		alert('Lütfen konu başlığı giriniz!');
		$('#mesaj_konusu').focus();
		return false;
	}
	if ($('#mesaj_detayi').val() == '') {
		alert('Lütfen Mesaj Detayini Giriniz!');
		$('#mesaj_detayi').focus();
		return false;
	}
	// var formData=new FormData($('#mesaj_gonder_form')[0]);
	var formData = $('#mesaj_gonder_form').serialize();
	// alert($("uploads")[0].files[0].size);

	sdata = geturlservice();
	urlService = sdata['urlService'];
	urlStr = urlService + 'mobil_mesaj_gonder.aspx';
	$.ajax({
		url: urlStr,
		type: "GET",
		data: formData,
		format: "json",
		beforeSend: function () {
			$('.loading').show();
		},
		success: function (datastr) {
			if (datastr == '') {
				alert('Mesajınız kaydedilemedi. Lütfen bilgilerinizi kontrol edip tekrar deneyin.');
				$('#mesaj_konusu').focus();
				return false;
			}

			var datas = $.parseJSON(datastr);
			alert(datas['liste']['Bildirim']);
			if (datas['liste']['Sonuc'] == 1) {
				$('#mesaj_konusu').val('');
				$('#mesaj_detayi').val('');
				doktor_hasta_detayini_goster(localStorage.getItem("hasta_giris_telno"), '', '#hasta_arama_sayfasi', '');
			}
			$('.loading').hide();
			return false;
		},
		cache: false,
		contentType: false,
		processData: false

	});
	return false;
}
/*Hastalar için Bitiş*/

/* doktorlar için başlangıç*/

$('#doktor_button_giris').bind('click', function () {
	div_cagir('#doktor_login_panel');
});

$('#doktor_button_kayit').bind('click', function () {
	doktor_login_post();
});
$('#dr_tel_no_ara').bind('click', function () {
	localStorage.setItem("dr_hasta_ara_tel_no", $('#dr_hasta_ara_tel_no').val());

	doktor_hasta_detayini_goster($('#dr_hasta_ara_tel_no').val(), '', '#hasta_arama_sayfasi', '');
	// div_cagir('#hasta_arama_sayfasi');
});
$('#dr_ad_soyad_gore_ara').bind('click', function () {
	dr_ad_soyad_gore_ara();
});
$('#doktor_ayarlar img').bind('click', function () {
	div_cagir('#doktor_login_panel');
});
$('#hasta_mesajlar img').bind('click', function () {
	div_cagir('#hasta_mesaj_gonder');
});

function mesajlar(getpersonelno) { 
	if(1==2){
		var okunmayan_mesaj = 0;
		sdata = geturlservice(localStorage.getItem("personelno"));
		urlService = sdata['urlService'];
		// url=urlService+'mobil_mesaj_liste.aspx?p='+localStorage.getItem("personelno")+'&o=1';
		if (getpersonelno != undefined) {
			url = urlService + 'mobil_mesaj_liste.aspx?p=' + getpersonelno + '&o=1';
		} else {
			url = urlService + 'mobil_mesaj_liste.aspx?p=' + localStorage.getItem("personelno");
		}
		// url='http://hts.aretkamar.com/js/sil.json';
		htmlstr = '';
		getRequest(url, function (data) {
			var dataa = JSON.parse(data.responseText);
			mesajlar_data = data.responseText;
			if (dataa['liste']['mesajlar'].length == 0) {
				//alert('Mesaj Kaydı Bulunamadı!');
				return false;
			} else {
				for (a = 0; a < dataa['liste']['mesajlar'].length; a++) {
					mdata = dataa['liste']['mesajlar'][a];
					htmlstr += '<table id="msg_liste_table' + mdata['MesajNo'] + '" style="width:100%;" class="mesaj_table" onclick="mesaj_okubtn_click(' + mdata['MesajNo'] + ');">';
					okundumu = '';
					// zarficon='<i class="fa fa-envelope-o"></i>';
					zarficon = '<img src="./img/envelope-o.png" width="36" height="36">';
					okundumutext = 'Okundu';
					if (mdata['Okundu'] == 1) {
						okunmayan_mesaj++;
						okundumu = 'mokunmadi';
						okundumutext = 'Okunmadı';
						// zarficon='<i class="fa fa-envelope"></i>';
						zarficon = '<img src="./img/envelope.png" width="36" height="30">';
					}
					htmlstr += '<tr class="' + okundumu + '"><td rowspan="3" style="padding:0px;width:24px;text-align:center;"><a title="' + okundumutext + '">' + zarficon + '</a></td><td colspan="2" style="text-align: right; padding-top: 5px;">' + mdata['Tarih'] + '</td></tr>';
					htmlstr += '<tr class="' + okundumu + '"><td style="text-align:left;">' + mdata['HastaAdSoyad'] + '</td></tr>';
					htmlstr += '<tr class="' + okundumu + '" style="width:100%;border-bottom:solid 1px #000;"><td style="text-align:left;">' + mdata['Konu'] + '<button style="display:none;" id="modalboxaid' + mdata['MesajNo'] + '" type="button" class="btn btn-info btn-lg" data-toggle="modal" data-target="#myModalMsg"></td></tr>';
					htmlstr += '</table>';
				}
				if (getpersonelno != undefined) {
					if (okunmayan_mesaj > 0) {

						$('#mesaj_count').html(okunmayan_mesaj);
						$('#mesaj_count').show();
					} else {
						$('#mesaj_count').hide();
					}
				} else {

					if (okunmayan_mesaj > 0) {
						$('#mesaj_count').html(okunmayan_mesaj);
						$('#mesaj_count').show();
					} else {
						$('#mesaj_count').hide();
					}
					$('#mesajlar_satir').html(htmlstr);
					div_cagir('#doktor_mesaj_listesi');
				}
			}
		});
	}
}

function mesaj_okubtn_click(mesaj_no) {
	console.log('mesaj_okubtn_click ....');
	var data = JSON.parse(mesajlar_data); //global değişkenden geliyor...
	mpopuphtml = '';
	mesaj_varmi = 0;
	mdetayhtml = ''; //Mesaj detay html burada oluşturalım
	galerihtml = ''; //Mesaj detay html burada oluşturalım
	sdata = geturlservice();
	urlServiceImg = sdata['urlServiceImg'];
	for (a = 0; a < data['liste']['mesajlar'].length; a++) {
		mdata = data['liste']['mesajlar'][a];
		if (mdata['MesajNo'] == mesaj_no) {
			// alert("here");
			mesaj_varmi = 1;
			mpopuphtml += '<table>';
			mpopuphtml += '	<tr>';
			mpopuphtml += '		<td style="font-weight:600;">Mesaj No:</td>';
			mpopuphtml += '		<td>' + mdata['MesajNo'] + '</td>';
			mpopuphtml += '	</tr>';
			mpopuphtml += '	<tr>';
			mpopuphtml += '		<td style="font-weight:600;">Hasta Ad Soyad:</td>';
			mpopuphtml += '		<td>' + mdata['HastaAdSoyad'] + '</td>';
			mpopuphtml += '	</tr>';
			mpopuphtml += '	<tr>';
			mpopuphtml += '		<td style="font-weight:600;">Eş Ad Soyad:</td>';
			mpopuphtml += '		<td>' + mdata['EsAdSoyad'] + '</td>';
			mpopuphtml += '	</tr>';
			mpopuphtml += '	<tr>';
			mpopuphtml += '		<td style="font-weight:600;">Tarih</td>';
			mpopuphtml += '		<td>' + mdata['Tarih'] + '</td>';
			mpopuphtml += '	</tr>';
			mpopuphtml += '	<tr>';
			mpopuphtml += '		<td style="font-weight:600;">Konu:</td>';
			mpopuphtml += '		<td>' + mdata['Konu'] + '</td>';
			mpopuphtml += '	</tr>';
			mpopuphtml += '	<tr>';
			mpopuphtml += '		<td style="font-weight:600;">Mesaj:</td>';
			mpopuphtml += '		<td>' + mdata['Mesaj'] + '</td>';
			mpopuphtml += '	</tr>';
			mpopuphtml += '	<tr>';
			mpopuphtml += '		<td style="font-weight:600;">Hasta Dosya No:</td>';
			mpopuphtml += '		<td>' + mdata['HastaDosyaNo'] + '</td>';
			mpopuphtml += '	</tr> ';
			mpopuphtml += '</table>';
			galerihtml += '';
			if (mdata['Dosyalar'].length > 0) {
				galerihtml += '<div class="row">';
				galerihtml += '	<div class="col-lg-12">';
				galerihtml += '		<h3 class="page-header">Ekler</h3>';

				for (s = 0; s < mdata['Dosyalar'].length; s++) {
					idata = mdata['Dosyalar'][s];
					galerihtml += '	<div class="col-lg-3 col-md-4 col-xs-6 thumb">';
					// galerihtml += '		<a class="thumbnail" href="#" data-image-id="" data-toggle="gmodal" data-title="EK :' + idata['Sira'] + '" data-caption="EK :' + idata['Sira'] + '" data-image="' + urlServiceImg + idata['Dosya'] + '" data-target="#image-gallery">'; 
					galerihtml += "		<a class=\"external\" onclick=\"yeni_sekmede_ac('" + urlServiceImg + idata['Dosya'] + "')\">";
					galerihtml += '			<img class="img-responsive" src="' + urlServiceImg + idata['Dosya'] + '" alt="EK :' + mdata['idata'] + '">';
					galerihtml += '		</a>';
					galerihtml += '	</div>';
				}


				galerihtml += '	</div>';
				galerihtml += '</div>';

			}
			$('#okunana_mesaj_id').val(mdata['MesajNo']);
			break;
		}
	}
	if (mesaj_varmi == 1) {
		console.log('mesaj_okubtn_click .... mesaj var 1 ');
		$('#myModalMsg  .modal-body').html(mpopuphtml);
		$('#doktor_mesaj_detayi #mesaj_content').html(mpopuphtml + '<div id="clear"></div>' + galerihtml);
	} else {
		console.log('mesaj_okubtn_click .... mesaj yok ');

		$('#myModalMsg .modal-body').html('<div class="alert alert-danger"><b>Uyarı:</b> Ulaşmaya Çalıştığınız Kayıt Bulunamadı!</div>');
	}
	$('#myModalMsg').modal('hide');
	console.log('mesaj_okubtn_click myModalMsg hide ');

	document.getElementById('modalboxaid' + mesaj_no).click();

	console.log('mesaj_okubtn_click myModalMsg clicked ');

	if (app) {
		$('#myModalMsg').modal('show');
	}


}

function dr_ad_soyad_gore_ara() {
	// var dr_tel_no_ara=$('#dr_tel_no_ara').val();
	var dr_hasta_ara_isim = $('#dr_hasta_ara_isim').val();
	var dr_hasta_ara_soyisim = $('#dr_hasta_ara_soyisim').val();
	sdata = geturlservice();
	urlService = sdata['urlService'];
	var url = urlService + 'mobil_hastabilgileri_liste.aspx?';
	if (dr_hasta_ara_isim == '' && dr_hasta_ara_soyisim == '') {
		alert('Hasta Kaydı Bulunamadı!');
		$('#dr_hasta_ara_isim').focus();
		return false;
	}
	if (dr_hasta_ara_isim != '') {
		isim = dr_hasta_ara_isim.trim();
		url += '&a=' + isim
	}
	if (dr_hasta_ara_soyisim != '') {
		soyisim = dr_hasta_ara_soyisim.trim();
		url += '&s=' + soyisim
	}
	url += '&p=' + localStorage.getItem("personelno");
	url = url.replace('?&', '?');
	getRequest(url, function (data) {
		var data = JSON.parse(data.responseText);
		if (data['liste']['hasta'].length == 0) {
			alert('Hasta Kaydı Bulunamadı!');
			$('#dr_hasta_ara_isim').focus();
			return false;
		} else {
			gelendata = data['liste']['hasta'];
			htmlstr = '';
			htmlstr += '<table class="table table-hover hasta_list" style="margin-bottom: 5px;">';
			htmlstr += '<tr><td><button id="hasta_detayi_geri_btn" type="button" class="btn btn-xs btn-default" onclick="div_cagir(\'#hasta_arama_sayfasi\');"><i class="fa fa-arrow-circle-o-left"></i> Geri</button></td>';
			for (a = 0; a < gelendata.length; a++) {
				if (gelendata[a] != undefined) {
					// console.log('>>'+gelendata[a]['EsAd']);
					htmlstr += '<tr><td><a onclick="doktor_hasta_detayini_goster(\'\',\'' + gelendata[a]['SabitTel'] + '\',\'#hasta_arama_sonuc\',\'' + gelendata[a]['ID'] + '\')">' + gelendata[a]['Ad'] + ' ' + gelendata[a]['Soyad'] + '<br>' + gelendata[a]['EsAd'] + '</a></td></tr>';

				}
			}
			htmlstr += '</table>';
			if(data['liste']['kayit_sayisi']>20){
				// htmlstr += '<div class="arama_sonuc_nokta" style="text-align: center; font-weight: bold; font-size: 24px;background-color:#d1cde6;display: inline-block;vertical-align: middle;line-height: normal;">...</div>';
				htmlstr += '<div class="arama_sonuc_nokta"> <span>... </span></div>';
			} 
			$('#hasta_arama_sonuc_ic').html(htmlstr);
			div_cagir('#hasta_arama_sonuc');
			// alert('>>'+data['liste']['hasta']);
			return false;


			return false;
		}
	});
}

function hasta_detayini_goster(telno, sabitno, geridiv, hasta_id) {
	/* BU FUNCTION SİLİNECEK*/
	telno = telno.replace(sabitno, '');
	if (telno == '' && hasta_id == '') {
		alert('Hasta Bilgilerine Ulaşılamadı!');
		return false;
	}
	sdata = geturlservice();
	urlService = sdata['urlService'];
	url = urlService + 'mobil_hastabilgileri.aspx?t=' + telno;
	if (hasta_id != '') {
		if (app && geridiv != '') {
			navbar.setupLeftButton("Back", 'back2.png', function () {
				div_cagir(geridiv);
			});
		}
		url = urlService + 'mobil_hastabilgileri.aspx?h=' + hasta_id;
	}
	$('#hasta_mesajlar').show();
	url += '&p=' + localStorage.getItem("personelno");
	//Burası ana sayfa
	$('#navbar_veli .left').html(right_btn_html);
	$('#navbar_veli .right').html('');
	$('#navbar_veli .center').html('TUPBEBEX');
	getRequest(url, function (data) {
		dataa = data;
		if (data.responseText == '') {
			alert('Hasta Bilgilerine Ulaşılamadı!');
			return false;
		} else {
			var data = JSON.parse(data.responseText);
			hasta_bilgileri_data = data.responseText;
			dataliste = data['liste'];
			hasta_bebek_data = dataliste['Bebekler'];

			donmus_bilgisi = '';
			TanilarKadin = '';
			InfertiliteDoktoru = '';
			onemli_notlar = '';
			ozet_data = getHastaOzeti(dataliste['ID']);
			referans = dataliste['Referans'];

			son_hasta_adi = dataliste['Ad'] + ' ' + dataliste['Soyad'];
			$('#sol_menu_hasta_adi_soyadi').html(dataliste['Ad'] + ' - ' + dataliste['Soyad']);
			$('#sol_menu_hasta_adi_telefonu').html(dataliste['CepTel']);
			htmlstr = '';
			htmlstr += '<div class="row">';
			// htmlstr+='	<div id="hasta_detay_ic">';
			htmlstr += '		<table class="table">';
			goster_css = '';
			htmlstr += '			<tr><td  style="width:120px;">';
			htmlstr += '				<table>';
			htmlstr += '					<tr><td><img class="img-responsive" style="margin-top: 10px; width: 100px;align:center;" src="' + urlService + 'mobil_hastaresim.aspx?h=' + dataliste['ID'] + '" alt="" title=""/></td></tr>';
			htmlstr += '				</table>';
			htmlstr += '				</td>';
			htmlstr += '				<td  style="padding-left:0px;padding-right:0px;">';
			htmlstr += '					<table style="width:100%;">';
			htmlstr += '						<tr><td><h3 style="margin-top:15px">' + dataliste['Ad'] + ' ' + dataliste['Soyad'] + '</h3><h6 style="margin-top:15px;margin:0px;">' + dataliste['EsAd']+ '</h6></td>';
			htmlstr +='<td style=""> <div class="pull-right"></div>';
			htmlstr += '						</td></tr>';
			htmlstr += '						<tr><td><h6 style="margin-top:15px">' + dataliste['EsAd']+ '</h6></td>';
			htmlstr +='<td style=""></tr>';
			if (dataliste['DogumTarihi'] != '') {
				htmlstr += '						<tr><td colspan="2">' + dataliste['DogumTarihi'] + ' (' + dataliste['Yas'] + ') </td></tr>';
			}
			htmlstr += '						<tr><td colspan="2">' + dataliste['CepTel'] + '</td></tr>';
			htmlstr += '						<tr><td colspan="2">Rh Uyuşmazlığı :<span style="color:#ff0000" id="rs_uyusmaszligi_yanan_sonen">' + dataliste['RHUyusmazligi'] + '</span></td></tr>';
			htmlstr += '						<tr><td colspan="2">Mesleği : ' + dataliste['Meslek'] + '</span></td></tr>';
			htmlstr += '						<tr><td colspan="2">' + referans + '</td></tr>';
			htmlstr += '						<tr><td colspan="2">Son Randevu: <span id="dr_hasta_detay_son_randevu_tarihi"></span></tr>';
			if (dataliste['GebelikDurumu'] != '') { //herif gebe ise   
				htmlstr += '						<tr id="kadin_gelisim_btn" style="display:none;"><td valign="middle" colspan="2"><button class="btn btn-warning btn-sm" data-toggle="modal" data-target="#kadin_gelisimi_goster" onclick="kadin_gelisimi_popup(\'' + dataliste['DogumHaftasi'] + '\');" type="button">GELİŞİMİ</button></td></tr>';
			}
               htmlstr += '						<tr id="takvime_aktar_btn" style="display:none;"><td valign="middle" colspan="2"><div class="takvim-progressbar-load-hide"><p style="height:2px"></p></div><button class="btn btn-warning btn-sm" onclick="takvime_ekle();" type="button">TAKVİME EKLE</button></td></tr>';
			htmlstr += '					</table>';

			htmlstr += '				</td>';
			htmlstr += '			</tr>';

			htmlstr += '		</table>';
			htmlstr += '		<input type="hidden" name="dr_randevu_ver_hasta_id" value="' + dataliste['ID'] + '"/>';
			// htmlstr+='	</div>';
			htmlstr += '</div>';
			htmlstr += '<div id="hasta_detayi_alt_blok_gebebilgisi" style="display:none;">';

			htmlstr += '</div>';
			htmlstr += '<div class="row" id="hasta_detayi_alt_blok_gebe_izleme" style="display:none;">';
			htmlstr += '</div>';
			htmlstr += '<div class="row" id="hasta_detayi_alt_blok_jinekoloji_izleme" style="display:none;">';
			htmlstr += '</div>';
			htmlstr += '<div class="row" id="hasta_detayi_alt_blok_jinekoloji_bilgisi" style="display:none;">';
			htmlstr += '</div>';
			htmlstr += '<div class="row" id="hasta_detayi_alt_blok_donmus_bilgisi" style="display:none;">';
			htmlstr += '</div>';
			htmlstr += '<div class="row" id="hasta_detayi_alt_blok_usg_izleme" style="display:none;">';
			htmlstr += '</div>';
			htmlstr += '<div class="row" id="hasta_detayi_alt_blok_jnkl_izleme" style="display:none;">';
			htmlstr += '</div>';
			htmlstr += '<div class="row" id="hasta_detayi_alt_blok_cerrahi_bilgisi" style="display:none;">';
			htmlstr += '</div>';
			htmlstr += ' <div id="dr_hasta_detay_randevular" class="row" style="margin:0px;padding:0px;"></div>';
			// hasta_detayi_alt_blok_usg_izleme
			htmlstr += '<div class="row" id="hasta_detayi_ultrason_menu" style="display:none;">';
			htmlstr += '	<div class="col-100">  <input id="input-2" type="checkbox" data-group-cls="btn-group-justified" data-off-title="JNKL" data-on-title="GEBE"></div><div class="col-100">';
			htmlstr += '		<table id="kan_tahlili_table">';

			htmlstr += '		</table>';
			htmlstr += '		<table id="idrar_tahlili_table">';

			htmlstr += '		</table>';
			htmlstr += '	</div>';
			htmlstr += '</div>';
			htmlstr += '<div class="row" id="hasta_detayi_anamez_bilgisi" style="display:none;">';
			htmlstr += '</div>';
			htmlstr += '<div class="row" id="hasta_detayi_alt_blok_cerrahi_izleme" style="display:none;">';
			htmlstr += '</div>';
			htmlstr += '<div class="row" id="hasta_detayi_ilac_bilgisi" style="display:none;">';
			htmlstr += '</div>';
			htmlstr += '<div id="" class="row" style="display:none;"></div>';
			htmlstr += '<div id="dr_hasta_detay_tahlileriniz_menu" class="row" style="display:none;">';
			htmlstr += '	<div class="col-100">  <input id="input-1" type="checkbox" data-group-cls="btn-group-justified" data-off-title="Kan Tahlili" data-on-title="İdrar Tahlili"></div><div class="col-100">';
			htmlstr += '		<table id="kan_tahlili_table">';

			htmlstr += '		</table>';
			htmlstr += '		<table id="idrar_tahlili_table">';

			htmlstr += '		</table>';
			htmlstr += '	</div>';
			htmlstr += '</div>';
			htmlstr += '<div class="row" id="hasta_detayi_genel_menu" style="display:none;"> ';
			// htmlstr+='	<div class="col-100">';
			htmlstr += '		<table id="hasta_detay_menu" class="table">';


			htmlstr += '			<tr style="border-bottom:solid 3px #fff;">';
			htmlstr += '				<td style="padding:10px;"><h3 style="color:#fff;">GEBELİK ARAÇLARI</h3>';
			htmlstr += '					<table id="hasta_detay_menu_btnlar">';
			htmlstr += '						<tr>';
			htmlstr += '							<td style="padding: 6px;width:50%;">';
			htmlstr += '								<button type="button" class="btn-block btn btn-default" id="hasta_detay_kilo_Sayaci" onclick="div_cagir(\'#hasta_detayi_kilo_sayaci\')"><div class="pull-left"><img width="44" class="img-responsive" src="img/ic-kilo.png" alt title="" /></div><div class="pull-left ycolor" style="margin-left:1px;text-align:left;color:#d0021b;margin-top:0px!important;">KİLO <br>SAYACI</div></button>';
			htmlstr += '							</td>';
			htmlstr += '							<td style="padding: 6px;width:50%;">';
			htmlstr += '							<button type="button" class="btn-block btn btn-default" id="hasta_detay_tansiyon_sayaci" onclick="div_cagir(\'#hasta_detayi_tansiyon_sayaci\');"><div class="pull-left"><img width="40" class="img-responsive" src="img/ic-tansiyon.png" alt title="" /></div><div class="pull-left ycolor" style="margin-left:1px;text-align:left;color:#d0021b;margin-top:0px!important;">TANSİYON <br>SAYACI</div></button>';
			htmlstr += '							</td>';
			htmlstr += '						</tr>';
			if (dataliste['GebelikDurumu'] != '') { // gebe ise 

				htmlstr += '						<tr>';
				htmlstr += '							<td style="padding: 6px">';
				htmlstr += '								<button type="button" class="btn-block btn btn-default" id="hasta_detay_tekme_sayaci" onclick="div_cagir(\'#hasta_detayi_tekme_sayaci\');" ><div class="pull-left"><img width="44" class="img-responsive" src="img/tekme_sayaci.png" alt title="" /></div><div class="pull-left ycolor" style="margin-left:1px;text-align:left;color:#d0021b;margin-top:0px!important;">TEKME<br> SAYACI</div></button>';
				htmlstr += '							</td>';
				htmlstr += '							<td style="padding: 6px">';
				htmlstr += '								<button type="button" class="btn-block btn btn-default" id="hasta_detay_fgaleri_sayaci" onclick="alert(\'Resim galerisi şu anda aktif değildir! Lütfen daha sonra deneyiniz...\')"><div class="pull-left"><img width="42" class="img-responsive" src="img/photo_galeri.png" alt title="" /></div><div class="pull-left ycolor" style="margin-left:1px;text-align:left;color:#d0021b;margin-top:0px!important;">RESİM <br> GALERİSİ</div></button>';
				htmlstr += '							</td>';
				htmlstr += '						</tr>';
			}

			htmlstr += '					</table>';
			htmlstr += '				</td>';
			htmlstr += '			</tr>';
			htmlstr += '			<tr style="border-bottom:solid 3px #fff;">';
			htmlstr += '				<td style="padding:10px;"><h3 style="color:#fff;">TEDAVİLERİNİZ</h3>';
			htmlstr += '					<table id="hasta_detay_menu_btnlar">';
			htmlstr += '						<tr>';
			htmlstr += '							<td style="padding: 6px;width:50%;">';
			htmlstr += '								<button type="button" class="btn-block btn btn-default" id="dr_hasta_detay_hasta_jnkl" onclick="dr_hasta_detay_div_goster_gizle(\'#hasta_detayi_alt_blok_jinekoloji_izleme\');"><!--<div class="pull-left"><img width="64" class="img-responsive" src="img/ic-kilo.png" alt title="" /></div>--><div class="pull-center ycolor">JNKL<br><span style="color:#000;" id="dr_hasta_detay_hasta_jnkl_sayisi"> </span></div></button>';
			htmlstr += '							</td>';
			htmlstr += '							<td style="padding: 6px">';
			htmlstr += '								<button type="button" class="btn-block btn btn-default" id="dr_hasta_detay_hasta_cerrahi" onclick="dr_hasta_detay_div_goster_gizle(\'#hasta_detayi_alt_blok_cerrahi_izleme\');"><!--<div class="pull-left"><img width="64" class="img-responsive" src="img/ic-kilo.png" alt title="" /></div>--><div class="pull-center ycolor">CERRAHİ<br><span style="color:#000;" id="dr_hasta_detay_hasta_cerrahi_sayisi"> </span></div></button>';
			htmlstr += '							</td>';
			htmlstr += '						</tr>';
			htmlstr += '						<tr>';
			htmlstr += '							<td style="padding: 6px">';
			htmlstr += '								<button type="button" class="btn-block btn btn-default" id="dr_hasta_detay_hasta_ilc" onclick="dr_hasta_detay_div_goster_gizle(\'#hasta_detayi_ilac_bilgisi\');"><!--<div class="pull-left"><img width="64" class="img-responsive" src="img/ic-kilo.png" alt title="" /></div>--><div class="pull-center ycolor">İLAÇ <br> TAKVİMİ<br><span style="color:#000;" id="dr_hasta_detay_hasta_ilc_sayisi"> </span></div></button>';
			htmlstr += '							</td>';
			htmlstr += '							<td style="padding: 6px">';
			htmlstr += '								<button type="button" class="btn-block btn btn-default" id="dr_hasta_detay_hasta_usg" onclick="dr_hasta_detay_div_goster_gizle(\'#hasta_detayi_ultrason_menu\', ' + dataliste["ID"] + ');"><!--<div class="pull-left"><img width="64" class="img-responsive" src="img/ic-kilo.png" alt title="" /></div>--><div class="pull-center ycolor">ULTRASON <br> BİLGİLERİNİZ<br><span style="color:#000;" id="dr_hasta_detay_hasta_usg_sayisi"> </span></div></button>';
			htmlstr += '							</td>';
			htmlstr += '						</tr>';
			htmlstr += '						<tr>';

			htmlstr += '							<td style="padding: 6px">';
			htmlstr += '								<button type="button" class="btn-block btn btn-default" id="dr_hasta_detay_hasta_usg" onclick="dr_hasta_detay_div_goster_gizle(\'#dr_hasta_detay_randevular\');"><!--<div class="pull-left"><img width="64" class="img-responsive" src="img/ic-kilo.png" alt title="" /></div>--><div class="pull-center ycolor">RANDEVULARINIZ<br></div></button>';
			htmlstr += '							</td>';
			htmlstr += '							<td style="padding: 6px">';
			htmlstr += '								<button type="button" class="btn-block btn btn-default" id="dr_hasta_detay_gebelik" onclick="dr_hasta_detay_div_goster_gizle(\'#hasta_detayi_alt_blok_gebebilgisi\');"> <div class="pull-center ycolor">GEBELİK<br>BİLGİSİ<br></div></button>';
			htmlstr += '							</td>';
			htmlstr += '						</tr>';
			htmlstr += '						<tr>';
			htmlstr += '							<td style="padding: 6px">';
			htmlstr += '								<button onclick="alert(\'Raporlarınız şu anda aktif değildir! Lütfen daha sonra deneyiniz...\')" type="button" class="btn-block btn btn-default" id="dr_hasta_detay_raporlariniz"><!--<div class="pull-left"><img width="64" class="img-responsive" src="img/ic-kilo.png" alt title="" /></div>--><div class="pull-center ycolor">RAPORLARINIZ<br></div></button>';
			htmlstr += '							</td>';
			htmlstr += '							<td style="padding: 6px">';
			htmlstr += '								<button type="button" onclick="dr_hasta_detay_div_goster_gizle(\'#dr_hasta_detay_tahlileriniz_menu\', ' + dataliste["ID"] + ');" class="btn-block btn btn-default" id="dr_hasta_detay_hasta_tahlilleriniz"><!--<div class="pull-left"><img width="64" class="img-responsive" src="img/ic-kilo.png" alt title="" /></div>--><div class="pull-center ycolor">TAHLİLLERİNİZ<br></div></button>';

			htmlstr += '							</td>';
			htmlstr += '						</tr>';
			htmlstr += '					</table>';
			htmlstr += '				</td>';
			htmlstr += '			</tr>';
			htmlstr += '		</table>';
			// htmlstr+='	</div>';
			htmlstr += '</div>';
			htmlstr += '<div id="hasta_detayi_alt_blok_ana" class="col-100">';
			htmlstr += '<div class="row">';
			htmlstr += '	<label for="input-username"><h3>DOKTORU :</h3></label><span id="dr_hasta_detay_doktor_adi" style="font-style: italic;"></span>';
			htmlstr += '	<div id="clear"></div><label for="input-username"><h4>TANILARI :</h4></label><span id="dr_hasta_detay_tanilar" style="font-style: italic;"></span>';
			htmlstr += '</div>';
			htmlstr += '</div>';
			htmlstr += '<div class="col-100" id="hasta_detay_bebek_menu_div">';
			htmlstr += '	<table id="hasta_detay_menu">';
			htmlstr += '		<tr><td>BEBEĞİNİZ MENÜ</td></tr>';
			htmlstr += '	</table>';
			htmlstr += '</div>';
			htmlstr += '<div class="row" id="hasta_detay_menu_div">';
			htmlstr += '<table id="hasta_detay_menu">';
			if (dataliste['GebelikDurumu'] != '') {
				ghaftasi = dataliste['DogumHaftasi'];
				ghaftasi = ghaftasi.split(' '); // Kaçıncı hafta olduğu alıyoruz...
				toplam_gebelik = 40; //40x7=9 Ay 10 Gün
				current_hafta = parseInt(ghaftasi[0]);
				// 40 Hafta 100% ise 29 Hafta % kaç eder...
				// Bir kadın gebeliğinin 29 Haftasını yaşıyor... Toplam gebelik ise 40 Hafta olduğuna göre bu kadının gebeliğinin % kaçı tamamlanmıştır ? 
				a = (current_hafta * 100 / toplam_gebelik);
				// a=10;
				htmlstr += '	<tr style="border-bottom:solid 3px #fff;">';
				htmlstr += '		<td style="padding:10px;">';
				htmlstr += '		<table style="width:100%;margin-top: 15px;" id="hasta_gebe_ana">';
				htmlstr += '			<tr>';
				htmlstr += '				<td style="width:42px;"><img src="img/sperm.png" alt="" title=""/></td>';
				htmlstr += '				<td style="padding-top: 18px;">';
				htmlstr += '					<div id="bar_click" class="progress pgebelik_zikkimi progress-bar-info">';
				htmlstr += '						<div class="progress-bar ppgebelik_zikkimi" style="width: ' + a + '%" data-placement="top-right" data-toggle="tooltip" title="' + dataliste['DogumHaftasi'] + '">';
				htmlstr += '						</div>';
				htmlstr += '					</div>';
				htmlstr += '				</td>';
				htmlstr += '				<td style="width:42px;"><img src="img/bayb-s.png" alt="" title=""/></td>';
				htmlstr += '			</tr>';
				htmlstr += '			<tr>';
				htmlstr += '				<td></td>';
				htmlstr += '				<td colspan="2" id="gebelik_sonuc_tarihi" class="text-right">Tahmini Doğum' + dataliste['TahminiDogumTarihi'] + '</td>';
				htmlstr += '			</tr>';
				htmlstr += '		</table>';
				htmlstr += '		</td>';
				htmlstr += '	</tr>'
			}
			htmlstr += '	<tr id="hasta_ana_sayfa_ikinci_satir">';
			htmlstr += '		<td>';
			htmlstr += '		<div class="col-100">';
			htmlstr += '			<div id="hasta_detay_falan_fistik" style="padding-top: 5px;"><div class="row">';
			class_hasta_ana = 'col-50';
			if (dataliste['Bebekler'].length > 0 && dataliste['GelecekRandevu'].length > 0) {
				class_hasta_ana = 'col-33';
			} else if (dataliste['Bebekler'].length == 0 && dataliste['GelecekRandevu'].length > 0) {
				class_hasta_ana = 'col-50';

			} else if (dataliste['Bebekler'].length > 0 && dataliste['GelecekRandevu'].length == 0) {
				class_hasta_ana = 'col-50';
			}
			if (dataliste['Bebekler'].length > 0) {
				htmlstr += '				<div class="' + class_hasta_ana + '">';
				htmlstr += '					<button onclick="dr_hasta_detay_div_goster_gizle(\'#hasta_detay_bebek_menu_div\')" type="button" class="btn-block btn btn-default" id="dr_hasta_detay_cocuk_cinsiyet" style="padding-left: 5px;padding-right: 5px;margin-bottom:5px">' + dataliste['BebekSayisi'] + ' <br><br><span>Bebek Bilgisi</span></button>';
				htmlstr += '				</div>';
			}
			htmlstr += '				<div class="' + class_hasta_ana + '">';
			htmlstr += '					<button style="padding-left: 5px;padding-right: 5px;margin-bottom:5px" onclick="div_cagir(\'#hasta_detayi_tansiyon_sayaci\');" type="button" class="btn-block btn btn-default" id="dr_hasta_detay_tansiyon">' + dataliste['Kilo'] + ' / ' + dataliste['BuyukTansiyon'] + '- ' + dataliste['KucukTansiyon'] + ' <br><br><span>Kilo Tansiyon</span></button>';
			htmlstr += '				</div>';
			if (dataliste['GelecekRandevu'].length > 0) {
				htmlstr += '				<div class="' + class_hasta_ana + '">';
				htmlstr += '					<button style="margin-bottom:5px;padding-left: 5px;padding-right: 5px;" type="button" class="btn-block btn btn-default" id="dr_hasta_detay_gelecek_muayene">' + dataliste['GelecekRandevu'][0]['Tarih'] + '<br><span id="gelecel_muayene_saati">' + dataliste['GelecekRandevu'][0]['Saat'] + '/' + dataliste['GelecekRandevu'][0]['RandevuTipi'] + '</span><br><span>Gelecek Muayene</span></button>';
				htmlstr += '				</div>';
			}
			// htmlstr+='			<table id="hasta_detay_falan_fistik" class="table" style="margin-top:10px;">';
			// htmlstr+='				<tr>';
			// if(dataliste['Bebekler'].length>0){ 
			// htmlstr+='		<td style="padding-right: 6px"><button onclick="dr_hasta_detay_div_goster_gizle(\'#hasta_detay_bebek_menu_div\')" type="button" class="btn-block btn btn-default" id="dr_hasta_detay_cocuk_cinsiyet" style="padding-left: 5px;padding-right: 5px;">'+dataliste['BebekSayisi']+' <br><br><span>Bebek Bilgisi</span></button></td>'; 
			// } 
			// htmlstr+='					<td style="padding-right: 6px"><button style="padding-left: 5px;padding-right: 5px;" onclick="div_cagir(\'#hasta_detayi_tansiyon_sayaci\');" type="button" class="btn-block btn btn-default" id="dr_hasta_detay_tansiyon">'+dataliste['Kilo']+' / '+dataliste['BuyukTansiyon']+'- '+dataliste['KucukTansiyon']+' <br><br><span>Kilo Tansiyon</span></button></td>';
			// if(dataliste['GelecekRandevu'].length>0){
			// htmlstr+='					<td><button style="padding-left: 5px;padding-right: 5px;" type="button" class="btn-block btn btn-default" id="dr_hasta_detay_gelecek_muayene">'+dataliste['GelecekRandevu'][0]['Tarih']+'<br><span id="gelecel_muayene_saati">'+dataliste['GelecekRandevu'][0]['Saat']+'/'+dataliste['GelecekRandevu'][0]['RandevuTipi']+'</span><br><span>Gelecek Muayene</span></button></td>';
			// }
			// htmlstr+='				</tr>';

			// htmlstr+='			</table>';
			htmlstr += '		</div></div>';
			htmlstr += '		</td>';
			htmlstr += '	</tr>'
			htmlstr += '	<tr style="border-top:solid 3px #fff;">';
			htmlstr += '		<td>';
			htmlstr += '			<div class="col-100">';
			htmlstr += '				<table id="hasta_detay_falan_fistik1" class="table" style="margin-top:10px;">';
			htmlstr += '					<tr>';
			htmlstr += '						<td style="padding-right: 6px; width: 50%;"><button type="button" class="btn-block btn btn-default" id="hasta_detay_siz" onclick="dr_hasta_detay_div_goster_gizle(\'#hasta_detayi_genel_menu\')"><div class="pull-left"><img class="img-responsive" src="img/none-bg-logo.png" alt title="" /></div><div class="pull-left yacolor">SİZ</div></button></td>';
			functionismi = '';
			if (dataliste['Bebekler'].length > 0) {
				functionismi = 'dr_hasta_detay_div_goster_gizle(\'#hasta_detay_bebek_menu_div\')';
			}
			htmlstr += '						<td style="width: 50%;"><button type="button" class="btn-block btn btn-default" id="hasta_detay_bebeginiz" onclick="' + functionismi + '"><div class="pull-left"><img class="img-responsive" src="img/baby-silhouette-clip-art-at-clker-com-vector-clip-art-online-Rd16Pg-clipart.png" alt title="" /></div><div class="pull-left ycolor">BEBEĞİNİZ</div></button></td>';
			htmlstr += '					</tr>';
			htmlstr += '				</table>';
			htmlstr += '			</div>';
			htmlstr += '		</td>';
			htmlstr += '	</tr>';
			htmlstr += '</table>';
			htmlstr += '</div>';
			div1 = '';
			div1_cizgi = '';
			$('#hasta_id').val(dataliste['ID']);
			$('#hasta_no').val(dataliste['ID']); //Mesajlaşma kısmı içni
			$('#doktor_no').val(dataliste['Doktoru']); //Mesajlaşma kısmı içni 
			htmlstr += '</div><!--hasta_detayi_alt_blok-->';
			$('#hasta_detay_ic').html(htmlstr);
			if (geridiv != '') {
				$('#hasta_detayi_geri_btn').attr('onclick', "div_cagir('" + geridiv + "');");
			}
			div_cagir('#hasta_bilgisi_detay');
			dr_hasta_detay_div_goster_gizle('#hasta_detay_menu_div');
			getHastaDetayRandevuListesi(dataliste['ID']);
			// getHastaDetayIlacKullanimi(dataliste['ID']);
			
			getHastaGebelikBilgisi(dataliste['ID']);
			// getjinekolojiBilgisi(dataliste['ID']);
			getcerrahiBilgisi(dataliste['ID']);
			// getUsgBilgisi(dataliste['ID']);
			// getJnklUsgBilgisi(dataliste['ID']);
			$('.ppgebelik_zikkimi').click();
			mesajgonder_set_hasta_ids(dataliste['ID'], dataliste['Doktoru']);
		}
	});
}

function doktor_hasta_detayini_goster(telno, sabitno, geridiv, hasta_id) {
	telno = telno.replace(sabitno, '');
	if (telno == '' && hasta_id == '') {
		alert('Hasta Bilgilerine Ulaşılamadı!');
		return false;
	}

	sdata = geturlservice();
	urlService = sdata['urlService'];
	url = urlService + 'mobil_hastabilgileri.aspx?t=' + telno;
	if (hasta_id != '') {
		if (geridiv != '') {
			console.log('hasta detay back div set:' + geridiv);
			setupLeftButton("Back", 'back2.png', function () {
				div_cagir(geridiv);
			});
		}
		url = urlService + 'mobil_hastabilgileri.aspx?h=' + hasta_id;
		if (localStorage.getItem('hasta_login') == 1) {
			hasta_detayini_goster('', '', '', hasta_id);
			//her ihtimale karşı bu kontrol olsun
			return false;
		}
	}
	if (localStorage.getItem('hasta_login') == 1) {
		hasta_detayini_goster(telno, '', '', '');
		//her ihtimale karşı bu kontrol olsun
		return false;
	}
	url += '&p=' + localStorage.getItem("personelno");


	getRequest(url, function (data) {
		dataa = data;
		if (data.responseText == '') {
			alert('Hasta Bilgilerine Ulaşılamadı!');
			return false;
		} else {
			var data = JSON.parse(data.responseText); 
			dataliste = data['liste'];
			// doktor_adi_soyadi=getdoktorAdSoyad(dataliste['Doktoru']);
			hasta_bilgileri_data = data.responseText;
			hasta_bebek_data = dataliste['Bebekler'];
			donmus_bilgisi = '';
			TanilarKadin = '';
			InfertiliteDoktoru = '';
			onemli_notlar = '';
			ozet_data = getHastaOzeti(dataliste['ID']);
			referans = dataliste['Referans'];
			htmlstr = '';
			htmlstr += '<div class="row">';
			// htmlstr+='	<div id="hasta_detay_ic">';
			htmlstr += '		<table class="table">';

			son_hasta_adi = dataliste['Ad'] + ' ' + dataliste['Soyad'];

			randevu_ver_html = '<a onclick="randevu_formu(\'' + dataliste['Ad'] + ' ' + dataliste['Soyad'] + '\',' + dataliste['ID'] + ');" id="hasta_detay_date_icona"><img id="hasta_detay_date_icon" src="img/calendar-icon.png" alt="" title="Randevu Ver" style="width:36px;height:36px;"/></a>';
			goster_css = '';
			if (localStorage.getItem('hasta_login') == 1) {
				//Hasta ise  randevu ver ve geri çıkmasın.
				randevu_ver_html = '';
				goster_css = 'display:none;';
			}

			htmlstr += '			<tr><td  style="width:120px;">';
			htmlstr += '				<table>';
			htmlstr += '					<tr><td><img class="img-responsive" style="margin-top: 10px; width: 100px;align:center;" src="' + urlService + 'mobil_hastaresim.aspx?h=' + dataliste['ID'] + '" alt="" title=""/></td></tr>';
			htmlstr += '				</table>';
			htmlstr += '				</td>';
			htmlstr += '				<td  style="padding-left:0px;padding-right:0px;">';
			htmlstr += '					<table style="width:100%;">';
			htmlstr += '						<tr><td><h3 style="margin-top:15px">' + dataliste['Ad'] + ' ' + dataliste['Soyad'] + '</h3><h6 style="margin-top:15px;margin:0px;">' + dataliste['EsAd']+ '</h6></td><td style=""><td style=""> <div class="pull-right">' + randevu_ver_html + '</div>';
			htmlstr += '						</td></tr>'; 
			if (dataliste['DogumTarihi'] != '') {
				htmlstr += '						<tr><td colspan="2">' + dataliste['DogumTarihi'] + ' (' + dataliste['Yas'] + ') </td></tr>';
			}
			htmlstr += '						<tr><td colspan="2"><a class="external btn-sm btn-warning " href="tel:' + dataliste['CepTel'] + '">' + dataliste['CepTel'] + '</a></td></tr>';
			htmlstr += '						<tr><td colspan="2">Rh Uyuşmazlığı :<span style="color:#ff0000" id="rs_uyusmaszligi_yanan_sonen">' + dataliste['RHUyusmazligi'] + '</span></td></tr>';
			htmlstr += '						<tr><td colspan="2">Mesleği : ' + dataliste['Meslek'] + '</span></td></tr>';
			htmlstr += '						<tr><td colspan="2">' + referans + '</td></tr>';
			htmlstr += '						<tr><td colspan="2">Son Randevu: <span id="dr_hasta_detay_son_randevu_tarihi"></span></tr>';
			htmlstr += '					</table>';
			htmlstr += '				</td>';
			htmlstr += '			</tr>';
			htmlstr += '		</table>';
			htmlstr += '		<input type="hidden" name="dr_randevu_ver_hasta_id" value="' + dataliste['ID'] + '"/>';
			htmlstr += '	</div>';
			// htmlstr+='</div>';
			htmlstr += '<div id="hasta_detayi_alt_blok_gebebilgisi" style="display:none;">';

			htmlstr += '</div>';
			htmlstr += '<div class="row" id="hasta_detayi_alt_blok_gebe_izleme" style="display:none;">';

			htmlstr += '</div>';
			htmlstr += '<div class="row" id="hasta_detayi_alt_blok_jinekoloji_izleme" style="display:none;">';

			htmlstr += '</div>';
			htmlstr += '<div class="row" id="hasta_detayi_alt_blok_jinekoloji_bilgisi" style="display:none;">';

			htmlstr += '</div>';
			htmlstr += '<div class="row" id="hasta_detayi_alt_blok_donmus_bilgisi" style="display:none;">';

			htmlstr += '</div>';
			htmlstr += '<div class="row" id="hasta_detayi_alt_blok_usg_izleme" style="display:none;">';

			htmlstr += '</div>';
			htmlstr += '<div class="row" id="hasta_detayi_alt_blok_iui_izleme" style="display:none;">';

			htmlstr += '</div>';
			htmlstr += '<div class="row" id="hasta_detayi_anamez_bilgisi" style="display:none;">';

			htmlstr += '</div>';
			htmlstr += '<div class="row" id="hasta_detayi_ilac_bilgisi" style="display:none;">';

			htmlstr += '</div>';

			htmlstr += '<div class="row" id="hasta_detayi_alt_blok_cerrahi_bilgisi" style="display:none;">';
			htmlstr += '</div>';
			htmlstr += '<div class="row" id="hasta_detayi_ultrason_menu" style="display:none;">';
			// htmlstr += '	<div class="col-100">  <input id="input-2" type="checkbox" data-group-cls="btn-group-justified" data-off-title="JNKL" data-on-title="GEBE"></div><div class="col-100">';
			// htmlstr += '		<table id="kan_tahlili_table">';

			// htmlstr += '		</table>';
			// htmlstr += '		<table id="idrar_tahlili_table">';

			// htmlstr += '		</table>';
			// htmlstr += '	</div>';
			htmlstr += '</div>';
			htmlstr += '<div id="hasta_detayi_alt_blok_ana" class="row">';
			htmlstr += '	<div class="col-100" style="padding: 0px;margin:0px;">';
			htmlstr += '		<table class="table">';
			htmlstr += '			<tr><td style="width:150px;"><h3>DOKTORU :</h3></td><td><span id="dr_hasta_detay_doktor_adi" style="font-style: italic;"></span></td></tr>';
			htmlstr += '			<tr><td><h3>TANILARI :</h3></td><td><span id="dr_hasta_detay_tanilar" style="font-style: italic;"></span></td></tr>';
			htmlstr += '		</table>';
			htmlstr += '	</div>';
			gebelik_btn_gizle_css='';
			if (localStorage.getItem('dr_user_gebelik_bilgisi') == 1 || localStorage.getItem('hasta_login') != null) {
				// gdetay_function = 'dr_hasta_detay_div_goster_gizle(\'#hasta_detayi_alt_blok_gebebilgisi\');';
				gdetay_function = 'gebe_bilgisi_goster('+dataliste['ID']+','+dataliste['AktifGebeIzleme']+');';
				if (dataliste['GebelikDurumu'] == '') {
					gdetay_function = '';
					gebelik_btn_gizle_css='display:none;';
				}
				
				htmlstr += '<div class="col-100" id="dr_hasta_detay_donmus_dis">';
				htmlstr += ' <button type="button" onclick="hasta_donmus_detay_goster('+dataliste['ID']+');" class="btn-block btn btn-info" id="dr_hasta_detay_donmus" style="font-size: 16px;padding-bottom:10px;"> ';
				htmlstr += ' 	<h3 style="margin-top:5px; line-height: 2px;padding-bottom:5px;">DONMUŞ BİLGİSİ</h3>';
				htmlstr += ' 	<span style="font-style: italic; font-size: 12px;margin-bottom:5px" id="dr_hasta_detay_donmus_data" >' + '' + '</span>';
				htmlstr += ' </button> ';
				htmlstr += '</div>';
				htmlstr += '<div class="col-100" style="margin-bottom:20px;">';
				htmlstr += ' <div class="row" style="border-bottom:0px solid #9a9697;"></div>';
				htmlstr += '</div>';
				
				htmlstr += '<div class="col-100" style="'+gebelik_btn_gizle_css+'">';
				htmlstr += ' <button type="button" onclick="' + gdetay_function + '" class="btn-block btn btn-success" id="dr_hasta_detay_gebelik" style="font-size: 16px;padding-bottom:10px;"> ';
				htmlstr += ' 	<h3 style="margin-top:5px; line-height: 2px;padding-bottom:5px;">GEBELİK BİLGİSİ</h3>';
				htmlstr += ' 	<span style="font-style: italic; font-size: 12px;margin-bottom:5px">' + dataliste['DogumHaftasi'] + '</span>';
				htmlstr += ' </button> ';
				htmlstr += '</div>';
				htmlstr += '<div class="col-100" style="margin-top:20px;">';
				htmlstr += ' <div class="row" style="border-bottom:2px solid #9a9697;"></div>';
				htmlstr += '</div>';
			}
			if (localStorage.getItem('dr_user_hasta_ozeti') == 1 || localStorage.getItem('hasta_login') != null) {
				htmlstr += '<div class="col-100" style="text-align:center;">';
				htmlstr += ' 	<h3>DENEME SAYISI ve TİPLERİ</h3>';
				htmlstr += '</div>';
			}
			// htmlstr+='<div class="row">';
			
			if (localStorage.getItem('dr_user_deneme_detay_bilgisi') == 1 || localStorage.getItem('hasta_login') != null) {
				htmlstr += '<div class="col-100">';
				htmlstr += '	 <table class="table" style="margin-bottom:0px;"><tr><td style="padding:2px;"> <button class="btn-block btn btn-warning" type="button" id="dr_hasta_detay_hasta_koh" onclick="dr_hasta_detay_div_goster_gizle(\'#hasta_detayi_alt_blok_jinekoloji_izleme\', '+dataliste['ID']+');" style="text-align:center;"><h5 style="color:#000;">KOH</h5><span style="color:#000;" id="dr_hasta_detay_hasta_koh_sayisi"> 0</span></button> </td><td style="padding:2px;"><button class="btn-block btn btn-success" type="button" id="dr_hasta_detay_hasta_det" onclick="dr_hasta_detay_div_goster_gizle(\'#hasta_detayi_ultrason_menu\',' + dataliste['ID'] +');"  style="text-align:center;background-color:#e582c3;border-color: #e478bf;"><h5 style="color:#000;">DET</h5><span style="color:#000;" id="dr_hasta_detay_hasta_det_sayisi">0</span></button></td><td style="padding:2px;"><button onclick="dr_hasta_detay_div_goster_gizle(\'#hasta_detayi_ilac_bilgisi\', '+dataliste['ID']+');" class="btn-block btn btn-success" type="button" id="dr_hasta_detay_hasta_iui" style="text-align:center;background-color:#93b1e5;border-color:#83a7e4;"><h5 style="color:#000;">IUI</h5><span style="color:#000;" id="dr_hasta_detay_hasta_iui_sayisi">0</span></button></td>				<td style="padding:2px;'+gebelik_btn_gizle_css+'" style="gebelik_bilgisi_alt_btn"><button class="btn-block btn btn-success" type="button" id="dr_hasta_detay_hasta_gebe" onclick="dr_hasta_detay_div_goster_gizle(\'#hasta_detayi_alt_blok_gebe_izleme\', '+dataliste['ID']+');" style="text-align:center;"><h5 style="color:#000;">GEBE</h5><span style="color:#000;" id="dr_hasta_detay_gebe_sayisi">0</span></button></td></tr></table>';
				htmlstr += '</div>';
			}
			// htmlstr+='</div>'; dr_hasta_detay_hasta_usg;
			htmlstr += '<div class="col-100" style="margin-top:20px;">';
			htmlstr += ' <div class="col-100" style="border-bottom:2px solid #9a9697;"></div>';
			htmlstr += '</div>';
			div1 = '';
			div1_cizgi = '';
			if (localStorage.getItem('hasta_login') == 1) {
				div1 = '';
			} else {
				if (localStorage.getItem('dr_user_gebelik_bilgisi') != 1) {
					div1 = 'display_none';
					div1_cizgi = 'display_none';
				}
			}
			htmlstr += '<div class="col-100" style="margin-top:5px;">';

			htmlstr += '	 <table class="table ' + div1 + '"><tr><td style="padding:3px;"><button onclick="getHastaDetayiAnamez(' + dataliste["ID"] + ');" class="btn-block btn btn-success" type="button" id="dr_hasta_detay_anamez" style="text-align:center;background-color:#93b1e5;border-color:#83a7e4;color:#000;font-weight:bold;padding-left:0px !important;padding-right:0px !important;">ANAMNEZ <br>BİLGİSİ</button></td>';
			$('#hasta_id').val(dataliste['ID']);
			$('#hasta_no').val(dataliste['ID']); //Mesajlaşma kısmı içni
			$('#doktor_no').val(dataliste['Doktoru']); //Mesajlaşma kısmı içni
			if (localStorage.getItem('hasta_login') == 1) {
				htmlstr += '		<td style="padding:3px;"><button onclick="div_cagir(\'#hasta_detayi_tekme_sayaci\');" class="btn-block btn btn-success" type="button" id="dr_hasta_detay_anamez" style="text-align:center;background-color:#f18382;border-color:#fb7675;color:#000;font-weight:bold;">TEKME <br>SAYACI</button></td>';
				htmlstr += '		<td style="padding:3px;"><button onclick="div_cagir(\'#hasta_mesaj_gonder\');" class="btn-block btn btn-success" type="button" id="dr_hasta_detay_anamez" style="text-align:center;background-color:#93b1e5;border-color:#83a7e4;color:#000;font-weight:bold;">DR.<br> MESAJ</button></td>';
			}
			htmlstr += '	</table>';
			htmlstr += '	';
			htmlstr += '</div>';
			if (localStorage.getItem('dr_user_hasta_ozeti') == 1 || localStorage.getItem('hasta_login') != null) {
				htmlstr += '<div class="col-100 ' + div1_cizgi + '" style="margin-top:10px;">';
				htmlstr += ' <div class="col-100" style="width:100%;border-bottom:2px solid #9a9697;"></div>';
				htmlstr += '</div>';

				htmlstr += '<div class="col-100 col-100" style="margin-top:20px;background-color:#f18382;">';
				htmlstr += '   <b>ÖNEMLİ NOTLAR :</b> <span id="dr_hasta_detay_onemli_notlar" style="font-style: italic;"></span>';
				htmlstr += '</div>';
			}
			if (localStorage.getItem('dr_user_randevulari_goster') == 1 || localStorage.getItem('hasta_login') != null) {
				// htmlstr+='<div class="col-100">';
				htmlstr += ' <div id="dr_hasta_detay_randevular" class="col-100" style="margin:0px;padding:0px;"></div>';
				// htmlstr+='</div>'; 
			}
			htmlstr += '</div><!--hasta_detayi_alt_blok-->';
			$('#hasta_detay_ic').html(htmlstr);
			if (geridiv != '') {
				$('#hasta_detayi_geri_btn').attr('onclick', "div_cagir('" + geridiv + "');");
			}
			div_cagir('#hasta_bilgisi_detay'); 
				getHastaDetayRandevuListesi(dataliste['ID']);
			
				// getHastaDetayIlacKullanimi(dataliste['ID']);
				getHastaGebelikBilgisi(dataliste['ID']);
				// getjinekolojiBilgisi(dataliste['ID']);
				// getUsgBilgisi(dataliste['ID']);
				// getJnklUsgBilgisi(dataliste['ID']);
					
				
				getdenemeler(dataliste['ID']);
				mesajgonder_set_hasta_ids(dataliste['ID'], dataliste['Doktoru']);  
		}
	});
	
	// sdata = JSON.parse(hasta_bilgileri_data.responseText);
	// sdata['liste'];
	// if(sdata['ID']>0){
		// getHastaDetayRandevuListesi(sdata['ID']); 
		// getHastaGebelikBilgisi(sdata['ID']);  
		// getdenemeler(sdata['ID']);
		// mesajgonder_set_hasta_ids(sdata['ID'], sdata['Doktoru']);  
	// } 
}

function getHastaDetayRandevuListesi(hasta_id) {
	sdata = geturlservice();
	urlService = sdata['urlService'];
	url = urlService + 'mobil_randevular.aspx?h=' + hasta_id;
	randevular_html = '';
	getRequest(url, function (data) {
		var data = JSON.parse(data.responseText);
		if (data['liste']['randevu'].length == 0) {
			return false;
		} else {
			dataliste = data['liste'];
			randevular_html += '<table style="">';
			randevular_html += '<tr><td colspan="2" style="font-weight:600;padding-top:10px;text-align: center;padding-bottom: 5px;">RANDEVULAR</td></tr>';
			for (a = 0; a < data['liste']['randevu'].length; a++) {
				if (a == 1) {
					$('#dr_hasta_detay_son_randevu_tarihi').html(rdata['Tarih']);
				}
				rdata = data['liste']['randevu'][a];
				randevular_html += '<tr>';
				randevular_html += '<td>Tarih :</td>';
				randevular_html += '<td>' + rdata['Tarih'] + ' ' + rdata['Saat'] + '</td>';
				randevular_html += '</tr>';
				randevular_html += '<tr>';
				randevular_html += '<td>Randevu Tipi :</td>';
				randevular_html += '<td>' + rdata['RandevuTipi'] + '</td>';
				randevular_html += '</tr>';
				randevular_html += '<tr style="border-bottom:1px solid #000;">';
				randevular_html += '<td>Bekleme Suresi :</td>';
				randevular_html += '<td>' + rdata['BeklemeSuresi'] + '</td>';
				randevular_html += '</tr>';
			}
			randevular_html += '</table>';
			$('#dr_hasta_detay_randevular').html(randevular_html);
			return false;
		}
	});
}

function gebe_bilgisi_goster(hasta_id,formno) {
	// url = urlService + 'mobil_ui_infertilite.aspx?h=' + hasta_id;
	$('#hasta_detayi_alt_blok_gebebilgisi').html('');
	url = urlService + 'mobil_ui_gebeizlemeler.aspx?h=' + hasta_id+'&s='+formno;
	htmlstr = '';
	gebeizleme_html_str = '';
	getRequest(url, function (data) { 
		dr_hasta_detay_div_goster_gizle('#hasta_detayi_alt_blok_gebebilgisi');
		$('#hasta_detayi_alt_blok_gebebilgisi').html(data.responseText);
	});
	// var dataa = JSON.parse(gebelikdata);
	// dr_hasta_detay_div_goster_gizle('#hasta_detayi_alt_blok_gebebilgisi');
	// for (a = 0; a < dataa['liste']['gebe_izleme'].length; a++) {
		// data = dataa['liste']['gebe_izleme'][a];
		// if (data['FormNo'] == formno) {
			// htmlstr += '<table style="border-bottom: solid 1px #000;background-color:#f4f3f8;width:100%;">';
			// htmlstr += '<tr><td style="color:#000;font-weight:bold;width: 150px;">Doktoru:</td><td>' + data['Doktoru'] + '</td></tr>';
			// htmlstr += '<tr><td style="color:#000;font-weight:bold;">Gebelik Oluşumu:</td><td>' + data['GebelikOlusumu'] + '</td></tr>';
			// htmlstr += '<tr><td style="color:#000;font-weight:bold;">ET Tarihi:</td><td>' + data['ETTarihi'] + '</td></tr>';
			// htmlstr += '<tr><td style="color:#000;font-weight:bold;">Gebelik Haftası:</td><td>' + data['GebelikSonuc'] + '</td></tr>';
			// if (localStorage.getItem("hasta_login") != 1) {
				// htmlstr += '<tr><td style="color:#000;font-weight:bold;">Anamnez:</td><td>' + data['Anamnez'] + '</td></tr>';
			// }
			// htmlstr += '<tr><td style="color:#000;font-weight:bold;">SAT:</td><td>' + data['SAT'] + '</td></tr>';
			// htmlstr += '<tr><td style="color:#000;font-weight:bold;">Adet Düzeni:</td><td>' + data['AdetDuzeni'] + '</td></tr>';
			// htmlstr += '<tr><td style="color:#000;font-weight:bold;">Karyotip:</td><td>' + data['Karyotip'] + '</td></tr>';
			// rhuyusmazligi = '';
			// if (data['RHUyusmazligi'] != undefined) {
				// rhuyusmazligi = data['RHUyusmazligi'];
			// }
			// htmlstr += '<tr><td style="color:#000;font-weight:bold;">Rh Uyuşmazlığı:</td><td>' + rhuyusmazligi + '</td></tr>';

			// htmlstr += '<tr><td style="color:#000;font-weight:bold;">Geçirilmiş Op:</td><td>' + data['GecirilmisOP'] + '</td></tr>';
			// htmlstr += '<tr><td style="color:#000;font-weight:bold;">Sist.Hastalık:</td><td>' + data['SistHastalik'] + '</td></tr>';
			// htmlstr += '<tr><td style="color:#000;font-weight:bold;">Kull.İlaç:</td><td>' + data['KullIlac'] + '</td></tr>';
			// htmlstr += '<tr><td style="color:#000;font-weight:bold;">Alerji:</td><td>' + data['Alerji'] + '</td></tr>';
			// htmlstr += '<tr><td style="color:#000;font-weight:bold;">Kilo,Boy,BMI:</td><td>' + data['KiloBoyBMI'] + '</td></tr>';
			// if (localStorage.getItem("hasta_login") != 1) {
				// htmlstr += '<tr><td style="color:#000;font-weight:bold;">Önemli Notlar:</td><td>' + data['OnemliNotlar'] + '</td></tr>';
			// }
			// htmlstr += '</table>';
			// if (data['Muayeneler'].length > 0) {
				// for (s = 0; s < data['Muayeneler'].length; s++) {
					// mdata = data['Muayeneler'][s];

					// htmlstr += '<table style="border-bottom: solid 1px #000;background-color:#ffede6;width:100%;">';
					// htmlstr += '<tr><td style="color:#000;font-weight:bold;width: 150px;">Muayene Tarihi:</td><td>' + mdata['MuayeneTarihi'] + '</td></tr>';
					// htmlstr += '<tr><td style="color:#000;font-weight:bold;">Kilo:</td><td>' + mdata['Kilo'] + '</td></tr>';
					// htmlstr += '<tr><td style="color:#000;font-weight:bold;">Tansiyon:</td><td>' + mdata['Tansiyon'] + '</td></tr>';
					// htmlstr += '<tr><td style="color:#000;font-weight:bold;">Gebelik Haftası:</td><td>' + mdata['GebelikHaftasi'] + '</td></tr>'; 
					// htmlstr += '<tr><td style="color:#000;font-weight:bold;">Tahimin Doğum Tarihi:</td><td>' + mdata['TahminiDogumTarihi'] + '</td></tr>';
					// htmlstr += '<tr><td style="color:#000;font-weight:bold;">Verilen İlaçlar:</td><td></td></tr>';
					// if (mdata['Ilaclar'].length > 0) {
						// for (l = 0; l < mdata['Ilaclar'].length; l++) {
							// midata = mdata['Ilaclar'][l];
							// if (midata != undefined) {
								// htmlstr += '<tr style="background-color:#fcf308"><td style="color:#000;font-weight:bold;">İlaç Adı:</td><td>' + midata['IlacAd'] + '</td></tr>';
								// htmlstr += '<tr style="background-color:#fcf308"><td style="color:#000;font-weight:bold;background-color:#fcf308">Açıklama:</td><td>' + midata['Aciklama'] + '</td></tr>';

							// }
						// }
					// }
					// htmlstr += '<tr><td style="color:#000;font-weight:bold;">Muayene Notları:</td><td>' + mdata['MuayeneNotlari'] + '</td></tr>';

					// htmlstr += '</table>';
				// }
			// }
			// htmlstr += '<table style="width: 150px;border-bottom: solid 1px #000;background-color:#c8f1e1;width:100%;">';
			// htmlstr += '<tr><td style="color:#000;font-weight:bold;width: 150px;">İkili Test:</td><td>' + data['IkiliTest'] + '</td></tr>';
			// htmlstr += '<tr><td style="color:#000;font-weight:bold;">Üçlü Test:</td><td>' + data['UcluTest'] + '</td></tr>';
			// htmlstr += '<tr><td style="color:#000;font-weight:bold;">Ayrıntılı USG:</td><td>' + data['AyrintiliUSG'] + '</td></tr>';
			// htmlstr += '<tr><td style="color:#000;font-weight:bold;">Şeker Yükleme:</td><td>' + data['SekerYukleme'] + '</td></tr>';
			// htmlstr += '<tr><td style="color:#000;font-weight:bold;">Parasentez:</td><td>' + data['Parasentez'] + '</td></tr>';
			// htmlstr += '<tr><td style="color:#000;font-weight:bold;">Amniyosentez:</td><td>' + data['Amniyosentez'] + '</td></tr>';
			// htmlstr += '<tr><td style="color:#000;font-weight:bold;">Serklaj:</td><td>' + data['Serklaj'] + '</td></tr>';
			// htmlstr += '<tr><td style="color:#000;font-weight:bold;">Redüksiyon:</td><td>' + data['Reduksiyon'] + '</td></tr>';
			// htmlstr += '</table>';

			// htmlstr += '<table style="width: 150px;border-bottom: solid 1px #000;background-color:#fcaee1;width:100%;">';
			// htmlstr += '<tr><td style="color:#000;font-weight:bold;width: 150px;">Sonuç:</td><td>' + data['GebelikSonuc'] + '</td></tr>';
			// htmlstr += '<tr><td style="color:#000;font-weight:bold;">Sonuç Tarihi:</td><td>' + data['GebelikSonucTarihi'] + '</td></tr>';
			// htmlstr += '<tr><td style="color:#000;font-weight:bold;">Doğum Haftası:</td><td>' + data['DogumHaftasi'] + '</td></tr>';
			// htmlstr += '<tr><td style="color:#000;font-weight:bold;">Gebelik Sayısı:</td><td>' + data['GebelikSayisi'] + '</td></tr>';
			// htmlstr += '<tr><td style="color:#000;font-weight:bold;">Doğum Şekli:</td><td>' + data['DogumSekli'] + '</td></tr>';
			// if (data['DogumDetaylari'].length > 0) {
				// for (i = 0; i < data['DogumDetaylari'].length; i++) {
					// ddetaydata = data['DogumDetaylari'][i];
					// if (ddetaydata != undefined) {
						// htmlstr += '<tr style="background-color:#fcddd2"><td style="color:#000;font-weight:bold;">Doğum Tarihi:</td><td>' + ddetaydata['DogumTarihi'] + '</td></tr>';
						// htmlstr += '<tr style="background-color:#fcddd2"><td style="color:#000;font-weight:bold;background-color:#fcddd2">Cinsiyet:</td><td>' + ddetaydata['Cinsiyet'] + '</td></tr>';
						// htmlstr += '<tr style="background-color:#fcddd2"><td style="color:#000;font-weight:bold;background-color:#fcddd2">Ağırlık:</td><td>' + ddetaydata['Agirlik'] + '</td></tr>';
						// htmlstr += '<tr style="background-color:#fcddd2"><td style="color:#000;font-weight:bold;background-color:#fcddd2">Doğum Tipi:</td><td>' + ddetaydata['DogumTipi'] + '</td></tr>';
					// }
				// }
			// }
			// htmlstr += '<tr><td style="color:#000;font-weight:bold;">Doğum Hastanesi:</td><td>' + data['DogumHastanesi'] + '</td></tr>';
			// htmlstr += '<tr><td style="color:#000;font-weight:bold;">Doğum Doktoru:</td><td>' + data['DogumDoktoru'] + '</td></tr>';
			// htmlstr += '</table>';
			// $('#hasta_detayi_alt_blok_gebebilgisi').html(htmlstr);
			// break;
		// }
	// }
	// alert(dataa['liste']['gebe_izleme'].length);
}

function getHastaGebelikBilgisi(hasta_id) {
	 
	// #hasta_detayi_alt_blok herşeyi bunun içinde atacağız
	//
	// onclick_function=$('#hasta_detayi_geri_btn').attr('onclick');
	// onclick_function=onclick_function.replace("div_cagir('","");
	// onclick_function=onclick_function.replace("');","");
	// new_function="doktor_hasta_detayini_goster('','','"+onclick_function+"','"+hasta_id+"');"//geri_btn_functionunu değiştiriyoruz.
	// $('#hasta_detayi_geri_btn').attr('onclick',''+new_function+'');
	sdata = geturlservice();
	urlService = sdata['urlService'];
	url = urlService + 'mobil_gebeizlemeler.aspx?h=' + hasta_id;
	htmlstr = '';
	gebeizleme_html_str = '';

	// $('[data-toggle="tooltip"]').tooltip('show');
	$('[data-toggle="tooltip"]').tooltip();
	$('[data-toggle="tooltip"]').find(".tooltip.fade.top").removeClass("in");

	getRequest(url, function (hastadata) {
		var dataa = JSON.parse(hastadata.responseText);
		gebelikdata = hastadata.responseText;
		if (dataa['liste']['gebe_izleme'].length == 0) {
			// $('#dr_hasta_detay_gebelik').attr('onclick','');//Buton tıklanmasın gebelik detayı yok ise
			$('#dr_hasta_detay_hasta_gebe').attr('onclick','');//Buton tıklanmasın gebelik detayı yok ise
			//Kadının ekranı ise 
			// if($('#hasta_gebe_ana').length>0){
			// Grafiği gizle
			// $('#hasta_gebe_ana').hide();
			// }
			return false;
		} else {
			// $('#dr_hasta_detay_hasta_jnkl_sayisi').html(data['liste']['gebe_izleme'].length);
			$('#dr_hasta_detay_gebe_sayisi').html(dataa['liste']['gebe_izleme'].length);
			if (dataa['liste']['gebe_izleme'].length == 0) {
				$('#dr_hasta_detay_hasta_gebe').attr('onclick','');//Gebelik şeysi yok ise tıklanmasın
			}
			// alert(data['liste']['gebe_izleme'].length);
			// return false;
			// for(s=0; s<data['Muayeneler'].length; s++){
			// alert(data['liste']['gebe_izleme'].length);
			// return false;
			// console.log('>>'+data['liste']['gebe_izleme'].length);
			for (a = 0; a < dataa['liste']['gebe_izleme'].length; a++) {
				data = dataa['liste']['gebe_izleme'][a];
				gebeizleme_html_str += '<tr><td><a onclick="gebe_bilgisi_goster(' +hasta_id+ ',' + data['FormNo'] + ');">GEBE İZLEME - ' + data['FormTarihi'] + '</a></td></tr>';
			}
			data = dataa['liste']['gebe_izleme'][0];
			htmlstr = '';
			htmlstr += '<div class="col-100"> <h3>GEBELİK BİLGİSİ</h3> </div><table style="border-bottom: solid 1px #000;background-color:#f4f3f8;width:100%;">';
			htmlstr += '<tr><td style="color:#000;font-weight:bold;width: 150px;">Doktoru:</td><td>' + data['Doktoru'] + '</td></tr>';
			htmlstr += '<tr><td style="color:#000;font-weight:bold;">Gebelik Oluşumu:</td><td>' + data['GebelikOlusumu'] + '</td></tr>';
			htmlstr += '<tr><td style="color:#000;font-weight:bold;">ET Tarihi:</td><td>' + data['ETTarihi'] + '</td></tr>';
			htmlstr += '<tr><td style="color:#000;font-weight:bold;">Gebelik Haftası:</td><td>' + data['GebelikSonuc'] + '</td></tr>';
			if (localStorage.getItem("hasta_login") != 1) {
				htmlstr += '<tr><td style="color:#000;font-weight:bold;">Anamnez:</td><td>' + data['Anamnez'] + '</td></tr>';
			}
			htmlstr += '<tr><td style="color:#000;font-weight:bold;">SAT:</td><td>' + data['SAT'] + '</td></tr>';
			htmlstr += '<tr><td style="color:#000;font-weight:bold;">Adet Düzeni:</td><td>' + data['AdetDuzeni'] + '</td></tr>';
			htmlstr += '<tr><td style="color:#000;font-weight:bold;">Karyotip:</td><td>' + data['Karyotip'] + '</td></tr>';
			rhuyusmazligi = '';
			if (data['RHUyusmazligi'] != undefined) {
				rhuyusmazligi = data['RHUyusmazligi'];
			}
			htmlstr += '<tr><td style="color:#000;font-weight:bold;">Rh Uyuşmazlığı:</td><td>' + rhuyusmazligi + '</td></tr>';

			htmlstr += '<tr><td style="color:#000;font-weight:bold;">Geçirilmiş Op:</td><td>' + data['GecirilmisOP'] + '</td></tr>';
			htmlstr += '<tr><td style="color:#000;font-weight:bold;">Sist.Hastalık:</td><td>' + data['SistHastalik'] + '</td></tr>';
			htmlstr += '<tr><td style="color:#000;font-weight:bold;">Kull.İlaç:</td><td>' + data['KullIlac'] + '</td></tr>';
			htmlstr += '<tr><td style="color:#000;font-weight:bold;">Alerji:</td><td>' + data['Alerji'] + '</td></tr>';
			htmlstr += '<tr><td style="color:#000;font-weight:bold;">Kilo,Boy,BMI:</td><td>' + data['KiloBoyBMI'] + '</td></tr>';
			if (localStorage.getItem("hasta_login") != 1) {
				htmlstr += '<tr><td style="color:#000;font-weight:bold;">Önemli Notlar:</td><td>' + data['OnemliNotlar'] + '</td></tr>';
			}
			htmlstr += '</table>';
			if (data['Muayeneler'].length > 0) {
				mcount = data['Muayeneler'].length - 1;

				for (s = 0; s < data['Muayeneler'].length; s++) {
					mdata = data['Muayeneler'][s];

					htmlstr += '<table style="border-bottom: solid 1px #000;background-color:#ffede6;width:100%;">';
					htmlstr += '<tr><td style="color:#000;font-weight:bold;width: 150px;">Muayene Tarihi:</td><td>' + mdata['MuayeneTarihi'] + '</td></tr>';
					htmlstr += '<tr><td style="color:#000;font-weight:bold;">Kilo:</td><td>' + mdata['Kilo'] + '</td></tr>';
					htmlstr += '<tr><td style="color:#000;font-weight:bold;">Tansiyon:</td><td>' + mdata['Tansiyon'] + '</td></tr>';
					htmlstr += '<tr><td style="color:#000;font-weight:bold;">Gebelik Haftası:</td><td>' + mdata['GebelikHaftasi'] + '</td></tr>';
					// $('#dr_hasta_detay_gebelik span').html(mdata['GebelikHaftasi']);
					htmlstr += '<tr><td style="color:#000;font-weight:bold;">Tahimin Doğum Tarihi:</td><td>' + mdata['TahminiDogumTarihi'] + '</td></tr>';
					htmlstr += '<tr><td style="color:#000;font-weight:bold;">Verilen İlaçlar:</td><td></td></tr>';
					if (mdata['Ilaclar'].length > 0) {
						for (l = 0; l < mdata['Ilaclar'].length; l++) {
							midata = mdata['Ilaclar'][l];
							if (midata != undefined) {
								htmlstr += '<tr style="background-color:#fcf308"><td style="color:#000;font-weight:bold;">İlaç Adı:</td><td>' + midata['IlacAd'] + '</td></tr>';
								htmlstr += '<tr style="background-color:#fcf308"><td style="color:#000;font-weight:bold;background-color:#fcf308">Açıklama:</td><td>' + midata['Aciklama'] + '</td></tr>';

							}
						}
					}
					htmlstr += '<tr><td style="color:#000;font-weight:bold;">Muayene Notları:</td><td>' + mdata['MuayeneNotlari'] + '</td></tr>';

					htmlstr += '</table>';

					if ($('#hasta_gebe_ana').length > 0) {
						if (s == mcount && 1 == 2) { //Son Muayene ise
							ghaftasi = mdata['GebelikHaftasi'];
							ghaftasi = ghaftasi.split(' '); // Kaçıncı hafta olduğu alıyoruz...
							toplam_gebelik = 40; //40x7=9 Ay 10 Gün
							current_hafta = parseInt(ghaftasi[0]);
							// 40 Hafta 100% ise 29 Hafta % kaç eder...
							// Bir kadın gebeliğinin 29 Haftasını yaşıyor... Toplam gebelik ise 40 Hafta olduğuna göre bu kadının gebeliğinin % kaçı tamamlanmıştır ? 
							a = (current_hafta * 100 / toplam_gebelik);
							$('.ppgebelik_zikkimi').attr('style', 'width:' + a + '%');
							$('.ppgebelik_zikkimi').attr('data-original-title', mdata['GebelikHaftasi']);
							$('.ppgebelik_zikkimi').attr('title', mdata['GebelikHaftasi']);

						}
					}
				}
			}
			if ($('#hasta_gebe_ana').length > 0) {
				$('#gebelik_sonuc_tarihi').html('Tahmini Doğ: ' + data['TahminiDogumTarihi']);
			}
			htmlstr += '<table style="width: 150px;border-bottom: solid 1px #000;background-color:#c8f1e1;width:100%;">';
			htmlstr += '<tr><td style="color:#000;font-weight:bold;width: 150px;">İkili Test:</td><td>' + data['IkiliTest'] + '</td></tr>';
			htmlstr += '<tr><td style="color:#000;font-weight:bold;">Üçlü Test:</td><td>' + data['UcluTest'] + '</td></tr>';
			htmlstr += '<tr><td style="color:#000;font-weight:bold;">Ayrıntılı USG:</td><td>' + data['AyrintiliUSG'] + '</td></tr>';
			htmlstr += '<tr><td style="color:#000;font-weight:bold;">Şeker Yükleme:</td><td>' + data['SekerYukleme'] + '</td></tr>';
			htmlstr += '<tr><td style="color:#000;font-weight:bold;">Parasentez:</td><td>' + data['Parasentez'] + '</td></tr>';
			htmlstr += '<tr><td style="color:#000;font-weight:bold;">Amniyosentez:</td><td>' + data['Amniyosentez'] + '</td></tr>';
			htmlstr += '<tr><td style="color:#000;font-weight:bold;">Serklaj:</td><td>' + data['Serklaj'] + '</td></tr>';
			htmlstr += '<tr><td style="color:#000;font-weight:bold;">Redüksiyon:</td><td>' + data['Reduksiyon'] + '</td></tr>';
			htmlstr += '</table>';

			htmlstr += '<table style="width: 150px;border-bottom: solid 1px #000;background-color:#fcaee1;width:100%;">';
			htmlstr += '<tr><td style="color:#000;font-weight:bold;width: 150px;">Sonuç:</td><td>' + data['GebelikSonuc'] + '</td></tr>';
			htmlstr += '<tr><td style="color:#000;font-weight:bold;">Sonuç Tarihi:</td><td>' + data['GebelikSonucTarihi'] + '</td></tr>';
			htmlstr += '<tr><td style="color:#000;font-weight:bold;">Doğum Haftası:</td><td>' + data['DogumHaftasi'] + '</td></tr>';
			htmlstr += '<tr><td style="color:#000;font-weight:bold;">Gebelik Sayısı:</td><td>' + data['GebelikSayisi'] + '</td></tr>';
			htmlstr += '<tr><td style="color:#000;font-weight:bold;">Doğum Şekli:</td><td>' + data['DogumSekli'] + '</td></tr>';
			if (data['DogumDetaylari'].length > 0) {
				dcount = data['DogumDetaylari'].length - 1;
				for (i = 0; i < data['DogumDetaylari'].length; i++) {
					ddetaydata = data['DogumDetaylari'][i];
					if (ddetaydata != undefined) {
						htmlstr += '<tr style="background-color:#fcddd2"><td style="color:#000;font-weight:bold;">Doğum Tarihi:</td><td>' + ddetaydata['DogumTarihi'] + '</td></tr>';
						htmlstr += '<tr style="background-color:#fcddd2"><td style="color:#000;font-weight:bold;background-color:#fcddd2">Cinsiyet:</td><td>' + ddetaydata['Cinsiyet'] + '</td></tr>';
						htmlstr += '<tr style="background-color:#fcddd2"><td style="color:#000;font-weight:bold;background-color:#fcddd2">Ağırlık:</td><td>' + ddetaydata['Agirlik'] + '</td></tr>';
						htmlstr += '<tr style="background-color:#fcddd2"><td style="color:#000;font-weight:bold;background-color:#fcddd2">Doğum Tipi:</td><td>' + ddetaydata['DogumTipi'] + '</td></tr>';
						if ($('#hasta_gebe_ana').length > 0) {
							if (i == dcount) { //Son Doğum

							}
						}
					}

				}
			}
			htmlstr += '<tr><td style="color:#000;font-weight:bold;">Doğum Hastanesi:</td><td>' + data['DogumHastanesi'] + '</td></tr>';
			htmlstr += '<tr><td style="color:#000;font-weight:bold;">Doğum Doktoru:</td><td>' + data['DogumDoktoru'] + '</td></tr>';
			htmlstr += '</table>';

			// }
		}
		$('#hasta_detayi_alt_blok_gebebilgisi').html('' + htmlstr);
		if (gebeizleme_html_str != '') {
			$('#hasta_detayi_alt_blok_gebe_izleme').html('<table class="table table-hover">' + gebeizleme_html_str + '</table>');
		}
	});
}

function getcerrahiBilgisi(hasta_id) {
	sdata = geturlservice();
	urlService = sdata['urlService'];
	url = urlService + 'mobil_formlar_cerrahi.aspx?h=' + hasta_id;
	htmlstr = '';
	gebeizleme_html_str = '';
	getRequest(url, function (hastadata) {
		var dataa = JSON.parse(hastadata.responseText);
		cerrahidata = hastadata.responseText;
		cerrahi_html_str = '';
		if (dataa['liste']['gebe_izleme'].length == 0) {
			$('#dr_hasta_detay_hasta_cerrahi').attr('onclick', ''); //Buton tıklanmasın gebelik detayı yok ise
			return false;
		} else {
			for (a = 0; a < dataa['liste']['gebe_izleme'].length; a++) {
				data = dataa['liste']['gebe_izleme'][a];
				cerrahi_html_str += '<tr><td><a onclick="cerrahi_bilgisi_goster(' + a + ');">CERRAHİ - ' + data['FormTarihi'] + '</a></td></tr>';
			}
			$('#dr_hasta_detay_hasta_cerrahi_sayisi').html(dataa['liste']['gebe_izleme'].length);
			if (cerrahi_html_str != '') {
				//Boş gelmemesi lazım
				$('#hasta_detayi_alt_blok_cerrahi_izleme').html('<table class="table table-hover">' + cerrahi_html_str + '</table>');
			}
		}
	});
	// cerrahi data
}

function getkanTahliliBilgisi(hasta_id) {
	if (hasta_id != undefined) {
		sdata = geturlservice();
		urlService = sdata['urlService'];
		url = urlService + 'mobil_kantahlil_sorgulama.aspx?h=' + hasta_id;
		htmlstr = '';
		gebeizleme_html_str = '';
		getRequest(url, function (kandata) {
			var dataa = JSON.parse(kandata.responseText);
			kan_tahlili_data = kandata.responseText;
			kan_html_str = '';
			if (dataa['liste']['KanTahlil'].length == 0) {
				// $('#dr_hasta_detay_hasta_cerrahi').attr('onclick','');//Buton tıklanmasın gebelik detayı yok ise
				kan_html_str = '<tr><td style="padding:20px;"><div class="alert alert-danger"><b>Uyarı:</b> Kan Tahlili Bilgisi Bulunamadı!</div></td></tr>';
				//Boş gelmemesi lazım
				$('#dr_hasta_detay_tahlileriniz_menu #kan_tahlili_table').html(kan_html_str);
				$('#dr_hasta_detay_tahlileriniz_menu #kan_tahlili_table').show();
				$('#dr_hasta_detay_tahlileriniz_menu #idrar_tahlili_table').hide();
				return false;
			} else {
				kan_html_str += '<tr><td colspan="3"><div class="text-right"><a onclick="mail_at_form(' + hasta_id + ',\'kan\')"><img src="img/mesajlar.png" alt="Mail Gönder" title="Mail Gönder" style="width:50px;height:50px;"/></div></td></tr>';
				for (a = 0; a < dataa['liste']['KanTahlil'].length; a++) {
					data = dataa['liste']['KanTahlil'][a];
					kan_html_str += '<tr><td>Form No :</td><td>' + data['FormNo'] + '</td></tr>';
					kan_html_str += '<tr><td>Tahlil Tipi :</td><td>' + data['TahlilTipi'] + '</td></tr>';
					kan_html_str += '<tr><td>Tahlil Tarihi :</td><td>' + data['TahlilTarihi'] + '</td></tr>';

					if (data['Degerler'].length > 0) {
						kan_html_str += '<tr><td>Geçerlilik Tarihi :</td><td>' + data['GecerlilikTarihi'] + '</td></tr>';
						kan_html_str += '<tr style="border-bottom:solid 3px #fff;">';
						kan_html_str += '	<td colspan="3" style="padding:10px;">';

						for (s = 0; s < data['Degerler'].length; s++) {
							kan_html_str += '		<table class="tahlil_degerleri">';
							ddata = data['Degerler'][s];
							kan_html_str += '			<tr><td style="font-weight:bold;">Başlık :</td><td>' + ddata['Baslik'] + '</td></tr>';
							if (ddata['Deger'] == '') {
								ddata['Deger'] = '-';
							}
							kan_html_str += '			<tr><td style="font-weight:bold;">Değer :</td><td>' + ddata['Deger'] + '</td></tr>';
							kan_html_str += '		</table>';
						}

						kan_html_str += '</td>';
						kan_html_str += '</tr>';
					} else {
						kan_html_str += '<tr style="border-bottom:solid 3px #fff;"><td style="color:#fff;font-weight:bold;">Geçerlilik Tarihi :</td><td>' + data['GecerlilikTarihi'] + '</td></tr>';
					}
				}
				//Boş gelmemesi lazım
				$('#dr_hasta_detay_tahlileriniz_menu #kan_tahlili_table').html(kan_html_str);
				$('#dr_hasta_detay_tahlileriniz_menu #kan_tahlili_table').show();
				$('#dr_hasta_detay_tahlileriniz_menu #idrar_tahlili_table').hide();
			}
		});
	}
}

function getidrarTahliliBilgisi(hasta_id) {
	sdata = geturlservice();
	urlService = sdata['urlService'];
	if (hasta_id != undefined) {
		url = urlService + 'mobil_idrartahlil_sorgulama.aspx?h=' + hasta_id;
		htmlstr = '';
		gebeizleme_html_str = '';
		getRequest(url, function (idrardata) {
			var dataa = JSON.parse(idrardata.responseText);
			idrar_tahlili_data = idrardata.responseText;
			kan_html_str = '';
			if (dataa['liste']['IdrarTahlil'].length == 0) {
				// $('#dr_hasta_detay_hasta_cerrahi').attr('onclick','');//Buton tıklanmasın gebelik detayı yok ise
				kan_html_str = '<tr><td><div class="alert alert-danger"><b>Uyarı:</b> İdrar Tahlili Bilgisi Bulunamadı!</div></td></tr>';
				//Boş gelmemesi lazım
				$('#dr_hasta_detay_tahlileriniz_menu #idrar_tahlili_table').html(kan_html_str);
				$('#dr_hasta_detay_tahlileriniz_menu #idrar_tahlili_table').show();
				$('#dr_hasta_detay_tahlileriniz_menu #kan_tahlili_table').hide();
				return false;
			} else {
				kan_html_str += '<tr><td colspan="3"><div class="text-right"><a onclick="mail_at_form(' + hasta_id + ',\'idrar\')"><img src="img/mesajlar.png" alt="Mail Gönder" title="Mail Gönder" style="width:50px;height:50px;"/></div></td></tr>';
				for (a = 0; a < dataa['liste']['IdrarTahlil'].length; a++) {
					data = dataa['liste']['IdrarTahlil'][a];
					kan_html_str += '<tr><td>Geliş Tarihi :</td><td>' + data['GelisTarihi'] + '</td></tr>';
					kan_html_str += '<tr><td>Rapor Tarihi :</td><td>' + data['RaporTarihi'] + '</td></tr>';
					kan_html_str += '<tr><td>Lab. Ref. No :</td><td>' + data['LabRefNo'] + '</td></tr>';
					kan_html_str += '<tr><td>Miktar :</td><td>' + data['Miktar'] + '</td></tr>';
					kan_html_str += '<tr><td>Renk :</td><td>' + data['Renk'] + '</td></tr>';
					kan_html_str += '<tr><td>Görünüş :</td><td>' + data['Gorunus'] + '</td></tr>';
					kan_html_str += '<tr><td>Yoğunluk :</td><td>' + data['Yoğunluk'] + '</td></tr>';
					kan_html_str += '<tr><td>pH :</td><td>' + data['pH'] + '</td></tr>';
					kan_html_str += '<tr><td>Lokosit :</td><td>' + data['Lokosit'] + '</td></tr>';
					kan_html_str += '<tr><td>Nitrit :</td><td>' + data['Nitrit'] + '</td></tr>';
					kan_html_str += '<tr><td>Protein :</td><td>' + data['Protein'] + '</td></tr>';
					kan_html_str += '<tr><td>Glukoz :</td><td>' + data['Glukoz'] + '</td></tr>';
					kan_html_str += '<tr><td>Ketonlar :</td><td>' + data['Ketonlar'] + '</td></tr>';
					kan_html_str += '<tr><td>Urobilinojen :</td><td>' + data['Urobilinojen'] + '</td></tr>';
					kan_html_str += '<tr><td>Bilirubin :</td><td>' + data['Bilirubin'] + '</td></tr>';
					kan_html_str += '<tr><td>Kan :</td><td>' + data['Kan'] + '</td></tr>';
					kan_html_str += '<tr><td>Eritrosit :</td><td>' + data['Eritrosit'] + '</td></tr>';
					kan_html_str += '<tr><td>Lokosit Text :</td><td>' + data['LokositText'] + '</td></tr>';
					kan_html_str += '<tr><td>Epitel Hucre :</td><td>' + data['EpitelHucre'] + '</td></tr>';
					kan_html_str += '<tr><td>Geçerlilik Tarihi :</td><td>' + data['GecerlilikTarih'] + '</td></tr>';
					kan_html_str += '<tr><td>İşlem Tarihi :</td><td>' + data['IslemTarih'] + '</td></tr>';
					kan_html_str += '<tr><td>Kurum Ref.No. :</td><td>' + data['KurumRefNo'] + '</td></tr>';
				}
				//Boş gelmemesi lazım
				$('#dr_hasta_detay_tahlileriniz_menu #idrar_tahlili_table').html(kan_html_str);
				$('#dr_hasta_detay_tahlileriniz_menu #idrar_tahlili_table').show();
				$('#dr_hasta_detay_tahlileriniz_menu #kan_tahlili_table').hide();

			}

		});
	}
}
/*Tupbebex*/
function getdenemeler(hasta_id){
	sdata = geturlservice();
	urlService = sdata['urlService'];
	url = urlService + 'mobil_denemeler.aspx?h=' + hasta_id;
	htmlstr = '';
	gebeizleme_html_str = '';
	getRequest(url, function (denemetext) {
		var dataa = JSON.parse(denemetext.responseText);
		denemelerdata=denemetext.responseText;
		if (dataa['liste']['deneme'].length>0) {
			koh_sayisi=0;
			det_sayisi=0;
			iui_sayisi=0;
			for (a = 0; a < dataa['liste']['deneme'].length; a++) { 
				data = dataa['liste']['deneme'][a];
				
				if(data['DenemeTipi']=='KOH'){
					koh_sayisi++;
				}else if(data['DenemeTipi']=='DET'){
					det_sayisi++;
				}else if(data['DenemeTipi']=='IUI'){
					iui_sayisi++;
				}
				// alert(koh_sayisi+'>>'+iui_sayisi+'>>>'+det_sayisi);
			}
			
			if(koh_sayisi>0){ 
				$('#dr_hasta_detay_hasta_koh_sayisi').html(koh_sayisi);
			}else{
				$('#dr_hasta_detay_hasta_koh').attr('onclick','');
				$('#dr_hasta_detay_hasta_koh_sayisi').html(koh_sayisi);
			}
			if(det_sayisi>0){
				$('#dr_hasta_detay_hasta_det_sayisi').html(det_sayisi);
			}else{
				$('#dr_hasta_detay_hasta_det').attr('onclick','');
				$('#dr_hasta_detay_hasta_det_sayisi').html(det_sayisi);
			}
			if(iui_sayisi>0){
				$('#dr_hasta_detay_hasta_iui_sayisi').html(iui_sayisi);
			}else{
				$('#dr_hasta_detay_hasta_iui').attr('onclick','');
				$('#dr_hasta_detay_hasta_iui_sayisi').html(iui_sayisi);
			}
		}
	});
	
}

function koh_list(hasta_id){ 
	var dataa = JSON.parse(denemelerdata);
	koh_list_html='';
	for (a = 0; a < dataa['liste']['deneme'].length; a++) {
		data = dataa['liste']['deneme'][a];
		if(data['DenemeTipi']=='KOH'){
			koh_sayisi++; 
			koh_list_html+= '<tr><td><a onclick="koh_bilgisi_goster('+hasta_id+',' +data['Sira']+ ');">KOH - ' + data['Tarih'] + '</a></td></tr>';
		}
	}
	if (koh_list_html != '') {
		//Boş gelmemesi lazım
		$('#hasta_detayi_alt_blok_jinekoloji_izleme').html('<table class="table table-hover" style="margin-top:20px;">' + koh_list_html + '</table>');
	}
} 

function koh_bilgisi_goster(hasta_id,id){
	sdata = geturlservice();
	$('#hasta_detayi_alt_blok_jinekoloji_bilgisi').html('');
	urlService = sdata['urlService'];
	url = urlService + 'mobil_ui_denemedetay.aspx?h=' + hasta_id+'&s='+id;
	// url ='http://art.tupbebex.com/mobil_ui_denemedetay.aspx?h=' + hasta_id+'&s='+id;
	htmlstr = '';
	koh_bilgisi_html_str = '';
	dr_hasta_detay_div_goster_gizle('#hasta_detayi_alt_blok_jinekoloji_bilgisi');
	getRequest(url, function (denemedetay) {
		koh_bilgisi_html_str =denemedetay.responseText
		// var dataa = JSON.parse(denemedetay.responseText);   
		// data = dataa['liste'];
		// koh_bilgisi_html_str += '<table style="border-bottom: solid 1px #000;background-color:#f4f3f8;width:100%;margin-bottom:3px;">';
			// koh_bilgisi_html_str += '<tr><td style="color:#000;font-weight:bold;width: 150px;">Deneme:</td><td>' + data['DenemeTipi'] + '</td></tr>'; 
			// koh_bilgisi_html_str += '<tr><td style="color:#000;font-weight:bold;width: 150px;">Doktoru:</td><td>' + data['Doktor'] + '</td></tr>'; 
			// koh_bilgisi_html_str += '<tr><td style="color:#000;font-weight:bold;width: 150px;">Form Tarih:</td><td>' + data['FormTarihi'] + '</td></tr>'; 
			// koh_bilgisi_html_str += '<tr><td style="color:#000;font-weight:bold;width: 150px;">SAT:</td><td>' + data['SATTarihi'] + '</td></tr>'; 
		// koh_bilgisi_html_str += '</table>'; 
		// koh_bilgisi_html_str += '<table style="border-bottom: solid 1px #000;background-color:#fdeae3;width:100%;margin-bottom:3px;">';
			// koh_bilgisi_html_str += '<tr><td style="color:#000;font-weight:bold;width: 150px;">HCG Tarihi:</td><td>' + data['HcgTarihi'] + '</td></tr>'; 
			// koh_bilgisi_html_str += '<tr><td style="color:#000;font-weight:bold;width: 150px;">OPU Tarihi:</td><td>' + data['OpuTarihi'] + '</td></tr>'; 
			// koh_bilgisi_html_str += '<tr><td style="color:#000;font-weight:bold;width: 150px;">Oosit:</td><td>' + data['EldeEdilenOosit'] + '</td></tr>';   
		// koh_bilgisi_html_str += '</table>';
		// koh_bilgisi_html_str += '<table style="border-bottom: solid 1px #000;background-color:#c8f1e1;width:100%;margin-bottom:3px;">';
			// koh_bilgisi_html_str += '<tr><td style="color:#000;font-weight:bold;width: 150px;">Emb. İşlem Tipi:</td><td>' + data['EmbriyolojiIslemTipi'] + '</td></tr>'; 
			// koh_bilgisi_html_str += '<tr><td style="color:#000;font-weight:bold;width: 150px;">M2:</td><td>' + data['SayiM2'] + '</td></tr>'; 
			// koh_bilgisi_html_str += '<tr><td style="color:#000;font-weight:bold;width: 150px;">2PN:</td><td>' + data['Sayi2PN'] + '</td></tr>';   
			// koh_bilgisi_html_str += '<tr><td style="color:#000;font-weight:bold;width: 150px;">Emb. Günü:</td><td>' + data['EmbriyolojiGun'] + '</td></tr>';   
			// koh_bilgisi_html_str += '<tr><td style="color:#000;font-weight:bold;width: 150px;">PGD İşlemi:</td><td>' + data['Pgd'] + '</td></tr>';   
		// koh_bilgisi_html_str += '</table>'; 
		// koh_bilgisi_html_str += '<table style="border-bottom: solid 1px #000;background-color:#fbd1ee;width:100%;margin-bottom:3px;">';
			// koh_bilgisi_html_str += '<tr><td style="color:#000;font-weight:bold;width: 150px;">ET Tarihi:</td><td>' + data['EmbriyolojiIslemTipi'] + '</td></tr>'; 
			// koh_bilgisi_html_str += '<tr><td style="color:#000;font-weight:bold;width: 150px;">ET Emb. Sayısı:</td><td>' + data['SayiM2'] + '</td></tr>';  
		// koh_bilgisi_html_str += '</table>'; 
		// koh_bilgisi_html_str += '<table style="border-bottom: solid 1px #000;background-color:#f5f812;width:100%;margin-bottom:3px;">';
			// koh_bilgisi_html_str += '<tr><td style="color:#000;font-weight:bold;width: 150px;">Beta-HCG Tarihi:</td><td>' + data['BetaHcgTarihi'] + '</td></tr>';  
			// koh_bilgisi_html_str += '<tr><td style="color:#000;font-weight:bold;width: 150px;">Beta-HCG Sonuç:</td><td>' + data['EmbriyolojiIslemTipi'] + '</td></tr>';  
		// koh_bilgisi_html_str += '</table>';
		// koh_bilgisi_html_str += '<table style="border-bottom: solid 1px #000;background-color:#fdeae3;width:100%;margin-bottom:3px;">';
			// koh_bilgisi_html_str += '<tr><td style="color:#000;font-weight:bold;width: 150px;">Gebelik Durumu:</td><td>' + data['GebelikDurumu'] + '</td></tr>';   
		// koh_bilgisi_html_str += '</table>';
		// if(data['IlacBilgileri'].length>0){
			// for (a = 0; a < data['IlacBilgileri'].length; a++) {
				// idata=data['IlacBilgileri'][a];
				// koh_bilgisi_html_str += '<table style="border-bottom: solid 1px #000;background-color:#f4f3f8;width:100%;margin-bottom:3px;">';
					// koh_bilgisi_html_str += '<tr><td style="color:#000;font-weight:bold;width: 150px;">İlaç Adı:</td><td>' + idata['IlacAdi'] + '</td></tr>';  
					// koh_bilgisi_html_str += '<tr><td style="color:#000;font-weight:bold;width: 150px;">Başlama Tarihi:</td><td>' + idata['BaslamaTarihi'] + '</td></tr>';  
					// koh_bilgisi_html_str += '<tr><td style="color:#000;font-weight:bold;width: 150px;">Gün:</td><td>' + idata['Gun'] + '</td></tr>';  
					// koh_bilgisi_html_str += '<tr><td style="color:#000;font-weight:bold;width: 150px;">Doz:</td><td>' + idata['Doz'] + '</td></tr>';  
				// koh_bilgisi_html_str += '</table>';
			// }
		// }
		// koh_bilgisi_html_str += '<table style="border-bottom: solid 1px #000;background-color:#fb07e1;width:100%;margin-bottom:3px;">';
			// koh_bilgisi_html_str += '<tr><td style="color:#000;font-weight:bold;width: 150px;">Önemli Notlar:</td><td>' + data['OnemliNotlar'] + '</td></tr>';   
		// koh_bilgisi_html_str += '</table>';
		
		$('#hasta_detayi_alt_blok_jinekoloji_bilgisi').html(koh_bilgisi_html_str + ''); 
	});
}
function hasta_donmus_detay_goster(hasta_id){
	sdata = geturlservice();
	$('#hasta_detayi_alt_blok_donmus_bilgisi').html('');
	urlService = sdata['urlService'];
	url = urlService + 'mobil_ui_donmus_bilgileri.aspx?h=' + hasta_id; 
	dr_hasta_detay_div_goster_gizle('#hasta_detayi_alt_blok_donmus_bilgisi');
	htmlstr = '';
	getRequest(url, function (donmusdata) {
		htmlstr =donmusdata.responseText;
		$('#hasta_detayi_alt_blok_donmus_bilgisi').html(htmlstr + ''); 
	}); 
}
function det_list(hasta_id){ 
	var dataa = JSON.parse(denemelerdata);
	det_list_html='';
	for (a = 0; a < dataa['liste']['deneme'].length; a++) {
		data = dataa['liste']['deneme'][a];
		if(data['DenemeTipi']=='DET'){ 
			det_list_html+= '<tr><td><a onclick="det_bilgisi_goster('+hasta_id+',' +data['Sira']+ ');">DET - ' + data['Tarih'] + '</a></td></tr>';
		}
	}
	if (det_list_html != '') {
		//Boş gelmemesi lazım  
		$('#hasta_detayi_ultrason_menu').html('<table class="table table-hover" style="margin-top:20px;">' + det_list_html + '</table>');
	}
}

function det_bilgisi_goster(hasta_id,id){
	$('#hasta_detayi_alt_blok_usg_izleme').html('');
	sdata = geturlservice();
	urlService = sdata['urlService'];
	// url = urlService + 'mobil_denemedetay.aspx?h=' + hasta_id+'&s='+id;
	url = urlService + 'mobil_ui_denemedetay.aspx?h=' + hasta_id+'&s='+id;
	htmlstr = '';
	det_bilgisi_html_str = '';
	dr_hasta_detay_div_goster_gizle('#hasta_detayi_alt_blok_usg_izleme');
	getRequest(url, function (denemedetay) {
		det_bilgisi_html_str=denemedetay.responseText;
		// var dataa = JSON.parse(denemedetay.responseText); 
	  
			 
		// data = dataa['liste'];
		// det_bilgisi_html_str += '<table style="border-bottom: solid 1px #000;background-color:#f4f3f8;width:100%;margin-bottom:3px;">';
			// det_bilgisi_html_str += '<tr><td style="color:#000;font-weight:bold;width: 150px;">Deneme:</td><td>' + data['DenemeTipi'] + '</td></tr>'; 
			// det_bilgisi_html_str += '<tr><td style="color:#000;font-weight:bold;width: 150px;">Form Tarih:</td><td>' + data['FormTarihi'] + '</td></tr>'; 
			// det_bilgisi_html_str += '<tr><td style="color:#000;font-weight:bold;width: 150px;">SAT:</td><td>' + data['SATTarihi'] + '</td></tr>'; 
			// det_bilgisi_html_str += '<tr><td style="color:#000;font-weight:bold;width: 150px;">Det Tarihi:</td><td>' + data['DetTarihi'] + '</td></tr>'; 
			// det_bilgisi_html_str += '<tr><td style="color:#000;font-weight:bold;width: 150px;">Çöz.Emb. Bilgi :</td><td>' + data['CozulenEmbBilgisi'] + '</td></tr>'; 
			// det_bilgisi_html_str += '<tr><td style="color:#000;font-weight:bold;width: 150px;">PGD İşlemi:</td><td>' + data['Pgd'] + '</td></tr>'; 
			
			
		// det_bilgisi_html_str += '</table>'; 
		  
		// det_bilgisi_html_str += '<table style="border-bottom: solid 1px #000;background-color:#f5f812;width:100%;margin-bottom:3px;">';
			// det_bilgisi_html_str += '<tr><td style="color:#000;font-weight:bold;width: 150px;">Beta-HCG Tarihi:</td><td>' + data['BetaHcgTarihi'] + '</td></tr>';  
			// det_bilgisi_html_str += '<tr><td style="color:#000;font-weight:bold;width: 150px;">Beta-HCG Sonuç:</td><td>' + data['BetaHcgSonucu'] + '</td></tr>';  
		// det_bilgisi_html_str += '</table>';
		// det_bilgisi_html_str += '<table style="border-bottom: solid 1px #000;background-color:#fdeae3;width:100%;margin-bottom:3px;">';
			// det_bilgisi_html_str += '<tr><td style="color:#000;font-weight:bold;width: 150px;">Gebelik Durumu:</td><td>' + data['GebelikDurumu'] + '</td></tr>';   
		// det_bilgisi_html_str += '</table>';
		// if(data['OnemliNotlar']==undefined){
			// data['OnemliNotlar']='-';
		// }
		// det_bilgisi_html_str += '<table style="border-bottom: solid 1px #000;background-color:#fb07e1;width:100%;margin-bottom:3px;">';
			// det_bilgisi_html_str += '<tr><td style="color:#000;font-weight:bold;width: 150px;">Önemli Notlar:</td><td>' + data['OnemliNotlar'] + '</td></tr>';   
		// det_bilgisi_html_str += '</table>';
		
		$('#hasta_detayi_alt_blok_usg_izleme').html(det_bilgisi_html_str + ''); 
	});
}

function iui_list(hasta_id){ 
	var dataa = JSON.parse(denemelerdata);
	iui_list_html='';
	for (a = 0; a < dataa['liste']['deneme'].length; a++) {
		data = dataa['liste']['deneme'][a];
		if(data['DenemeTipi']=='IUI'){ 
			iui_list_html+= '<tr><td><a onclick="iui_bilgisi_goster('+hasta_id+',' +data['Sira']+ ');">IUI - ' + data['Tarih'] + '</a></td></tr>';
		}
	}
	if (iui_list_html != '') {
		//Boş gelmemesi lazım
		$('#hasta_detayi_ilac_bilgisi').html('<table class="table table-hover" style="margin-top:20px;">' + iui_list_html + '</table>');
	}
}
function iui_bilgisi_goster(hasta_id,id){
	sdata = geturlservice();
	urlService = sdata['urlService'];
	// url = urlService + 'mobil_denemedetay.aspx?h=' + hasta_id+'&s='+id;
	url = urlService + 'mobil_ui_denemedetay.aspx?h=' + hasta_id+'&s='+id;
	htmlstr = '';
	iui_bilgisi_html_str = '';
	dr_hasta_detay_div_goster_gizle('#hasta_detayi_alt_blok_iui_izleme');
	getRequest(url, function (denemedetay) {
		iui_bilgisi_html_str=denemedetay.responseText;
		// var dataa = JSON.parse(denemedetay.responseText); 
	  
			 
		// data = dataa['liste'];
		// iui_bilgisi_html_str += '<table style="border-bottom: solid 1px #000;background-color:#f4f3f8;width:100%;margin-bottom:3px;">';
			// iui_bilgisi_html_str += '<tr><td style="color:#000;font-weight:bold;width: 150px;">Deneme:</td><td>' + data['DenemeTipi'] + '</td></tr>'; 
			// iui_bilgisi_html_str += '<tr><td style="color:#000;font-weight:bold;width: 150px;">Form Tarih:</td><td>' + data['FormTarihi'] + '</td></tr>'; 
			// iui_bilgisi_html_str += '<tr><td style="color:#000;font-weight:bold;width: 150px;">İşlem Tipi:</td><td>' + data['IslemTipi'] + '</td></tr>'; 
			// iui_bilgisi_html_str += '<tr><td style="color:#000;font-weight:bold;width: 150px;">SAT:</td><td>' + data['SATTarihi'] + '</td></tr>';  
			// iui_bilgisi_html_str += '<tr><td style="color:#000;font-weight:bold;width: 150px;">HCG Tarihi :</td><td>' + data['HcgTarihi'] + '</td></tr>'; 
			// iui_bilgisi_html_str += '<tr><td style="color:#000;font-weight:bold;width: 150px;">PGD İşlemi:</td><td>' + data['Pgd'] + '</td></tr>'; 
			
			
		// iui_bilgisi_html_str += '</table>'; 
		  
		// iui_bilgisi_html_str += '<table style="border-bottom: solid 1px #000;background-color:#f5f812;width:100%;margin-bottom:3px;">';
			// iui_bilgisi_html_str += '<tr><td style="color:#000;font-weight:bold;width: 150px;">Beta-HCG Tarihi:</td><td>' + data['BetaHcgTarihi'] + '</td></tr>';  
			// iui_bilgisi_html_str += '<tr><td style="color:#000;font-weight:bold;width: 150px;">Beta-HCG Sonuç:</td><td>' + data['BetaHcgSonucu'] + '</td></tr>';  
		// iui_bilgisi_html_str += '</table>';
		// iui_bilgisi_html_str += '<table style="border-bottom: solid 1px #000;background-color:#fdeae3;width:100%;margin-bottom:3px;">';
			// iui_bilgisi_html_str += '<tr><td style="color:#000;font-weight:bold;width: 150px;">Gebelik Durumu:</td><td>' + data['GebelikDurumu'] + '</td></tr>';   
		// iui_bilgisi_html_str += '</table>';
		// if(data['OnemliNotlar']==undefined){
			// data['OnemliNotlar']='-';
		// }
		// iui_bilgisi_html_str += '<table style="border-bottom: solid 1px #000;background-color:#fb07e1;width:100%;margin-bottom:3px;">';
			// iui_bilgisi_html_str += '<tr><td style="color:#000;font-weight:bold;width: 150px;">Önemli Notlar:</td><td>' + data['OnemliNotlar'] + '</td></tr>';   
		// iui_bilgisi_html_str += '</table>';
		
		$('#hasta_detayi_alt_blok_iui_izleme').html(iui_bilgisi_html_str + ''); 
	});
}
/* Tupbebex bitiş */
function getjinekolojiBilgisi(hasta_id) {
	/* BU FUNCTION SİLİNECEK*/
	sdata = geturlservice();
	urlService = sdata['urlService'];
	url = urlService + 'mobil_jinekoloji.aspx?h=' + hasta_id;
	htmlstr = '';
	gebeizleme_html_str = '';
	
	getRequest(url, function (hastadata) {
		var dataa = JSON.parse(hastadata.responseText);
		jinekolojidata = hastadata.responseText;
		jinekoloji_html_str = '';
		if (dataa['liste']['jinekoloji'].length == 0) {
			$('#dr_hasta_detay_hasta_jnkl').attr('onclick', ''); //Buton tıklanmasın gebelik detayı yok ise
			return false;
		} else {
			for (a = 0; a < dataa['liste']['jinekoloji'].length; a++) {
				data = dataa['liste']['jinekoloji'][a];
				jinekoloji_html_str += '<tr><td><a onclick="jinekoloji_bilgisi_goster(' + a + ');">JİNEKOLOJİ - ' + data['FormTarihi'] + '</a></td></tr>';
			}
			$('#dr_hasta_detay_hasta_jnkl_sayisi').html(dataa['liste']['jinekoloji'].length);
			if (jinekoloji_html_str != '') {
				//Boş gelmemesi lazım
				$('#hasta_detayi_alt_blok_jinekoloji_izleme').html('<table class="table table-hover" style="margin-top:20px;">' + jinekoloji_html_str + '</table>');
			}
		}
	});
	// jinekolojidata
}

function getHastaDetayIlacKullanimi(hasta_id, sdate, edate) {
	/* BU FUNCTION SİLİNECEK*/
	sdata = geturlservice();
	urlService = sdata['urlService'];
	var datedate = new Array();
	url = urlService + 'mobil_ilac_takvim.aspx?h=' + hasta_id;
	// console.log ("ilaç data:"+url);
	getRequest(url, function (hastailacdata) {
		// console.log (">> ilaç data alındı.... "+hastailacdata.responseText);
		var dataa = JSON.parse(hastailacdata.responseText);
		ilactakvimidata = hastailacdata.responseText; //Full datayı çekeceğiz çünkü ilaç sayısını alabilmek için bu şart bu global değişkenden içeriği süzeceğiz saçmalık herif hasta bilgisini gönderirken en azında sayıları gönderseydi..

		$('#dr_hasta_detay_hasta_ilc_sayisi').html(dataa['liste']['ilac_takvim'].length);


		if (dataa['liste']['ilac_takvim'].length == 0) {


			htmlstr = '<div class="col-100"> <h3>İLAÇ KULLANIMI</h3> </div>';
			$('#dr_hasta_detay_hasta_ilc').attr('onclick', ''); //Buton tıklanmasın ilaç kullanımı yok ise ise
			$('#hasta_detayi_ilac_bilgisi').html(htmlstr);
			// console.log (">> ilaç data alındı.... length 0 ");

			$('#ilac_kullanim_datepicker').datepicker({
				inline: true,
				format: 'dd.mm.yyyy',
				language: "tr",
				beforeShowDay: function (date) {
					if (onlyThisDates != '') {
						var dt_ddmmyyyy = date.getDate() + '.' + (date.getMonth() + 1) + '.' + date.getFullYear();
						if (onlyThisDates.indexOf(dt_ddmmyyyy) != -1) {
							return {
								tooltip: 'This date is enabled',
								classes: 'active'
							};
						} else {
							return false;
						}
					} else {
						return false;
					}
				}
			}).on('changeDate', function (event) {
				var d = new Date(event.date);
				secilen_tarih = getFormattedDate(d, '.');
				alert("Bugün Kullanacağınız İlaç Bulunmamaktadır!");
				return false;
			});
			return false;
		} else {
			htmlstr = '<div class="col-100"> <h3>İLAÇ KULLANIMI</h3> </div>';
			htmlstr += '<div class="row col-100"><div id="ilac_kullanim_datepicker" style="width:100%!important;"></div></div>';
			htmlstr += '<div class="col-100"><div id="gunluk_ilaclar" style="padding-top:20px;"></div></div>';

			// console.log (">> ilaç data length.... "+dataa['liste']['ilac_takvim'].length);


			$('#hasta_detayi_ilac_bilgisi').html(htmlstr);
			for (a = 0; a < dataa['liste']['ilac_takvim'].length; a++) {
				data = dataa['liste']['ilac_takvim'][a];
				tarihtmp = data['Tarih'];
				tarihtmp = tarihtmp.split('.');
				day = parseInt(tarihtmp[0]);
				month = parseInt(tarihtmp[1]);
				year = parseInt(tarihtmp[2]);
				tarih = day + '.' + month + '.' + year;
				datedate[a] = tarih;
			} 
			//dr_hasta_detay_hasta_ilc_sayisi
			var onlyThisDates = datedate;
			$('#ilac_kullanim_datepicker').datepicker({
				inline: true,
				format: 'dd.mm.yyyy',
				language: "tr",
				beforeShowDay: function (date) {
					if (onlyThisDates != '') {
						var dt_ddmmyyyy = date.getDate() + '.' + (date.getMonth() + 1) + '.' + date.getFullYear();
						if (onlyThisDates.indexOf(dt_ddmmyyyy) != -1) {
							return {
								tooltip: 'This date is enabled',
								classes: 'active'
							};
						} else {
							return false;
						}
					} else {
						return false;
					}
				}
			}).on('changeDate', function (event) {
				var d = new Date(event.date);
				secilen_tarih = getFormattedDate(d, '.');
				ilac_html = '';
				ilac_kullancakmi = 0;
				ilac_html += '<table style="width:100%;"><tr><td colspan="4" align="center"><h3 style="font-weight:600;padding-top:10px;">' + secilen_tarih + '</h3> </td></tr>';
				if (dataa['liste']['ilac_takvim'].length > 0) {
					for (a = 0; a < dataa['liste']['ilac_takvim'].length; a++) {
						data = dataa['liste']['ilac_takvim'][a];
						if (secilen_tarih == data['Tarih']) {
							if (data['Ilaclar'].length > 0) {
								count = 0;
								for (s = 0; s < data['Ilaclar'].length; s++) {
									idata = data['Ilaclar'][s];
									count = s;
									sey = '';
									if (idata['Sabah'] != '') {
										// sey+=' - '+idata['Sabah'];  
										if (idata['Kullanim'] == '') {
											sey += 'Sabah';
										} else {
											sey += '- Sabah';
										}
									}
									if (idata['Ogle'] != '') {
										// sey+=' - '+idata['Ogle']; 
										if (idata['Kullanim'] == '') {
											sey += 'Sabah';
										} else {
											sey += '- Sabah';
										}
									}
									if (idata['Aksam'] != '') {
										// sey+=' - '+idata['Aksam']; 
										if (idata['Kullanim'] == '') {
											sey += 'Akşam';
										} else {
											sey += '- Akşam';
										}
									}

									ilac_html += '<tr>';
									if (idata['Resim'] != '') {
										ilac_html += '<td rowspan="4" style="width: 110px;" align="center"><img src="' + urlServiceImg + idata['Resim'] + '"  style="width:100px;" class="img-responsive" alt="" title=""/></td>';
									} else {
										ilac_html += '<td rowspan="4" style="width: 110px;" align="center"></td>';
									}
									ilac_html += '<td style="color:#556470;font-weight:600;padding-top:10px;">İlaç Adı:</td><td style="color:#b3bfc7;">' + idata['Ilac'] + '</td><td rowspan="4" align="center" valign="middle"><a onclick="ilac_detay(' + count + ',\'' + secilen_tarih + '\');" >Detay</a></td></tr>';
									ilac_html += '<tr><td style="color:#556470;font-weight:600;">Doz:</td><td style="color:#b3bfc7;">' + idata['Doz'] + '</td></tr>';
									ilac_html += '<tr><td style="color:#556470;font-weight:600;">Kullanımı:</td><td style="color:#b3bfc7;">' + idata['Kullanim'] + ' ' + sey + '</td></tr>';

									ilac_html += '<tr><td style="font-weight:600;color:#556470;">Açıklama:</td><td style="color:#b3bfc7;">' + idata['Aciklama'] + '</td></tr>';
									ilac_html += '<tr style="padding-bottom:20px;background:transparent;border-bottom: solid 1px #ccc;"><td style="font-weight:600;color:#556470;" colspan="4"> </td></tr>';
									count++;
								}

							}
							ilac_kullancakmi = 1;
							break;
						}
					}
				}
				if (ilac_kullancakmi == 1) {
					$('#hasta_detayi_ilac_bilgisi #gunluk_ilaclar').html(ilac_html); 
				} else {
					alert("Bugün Kullanacağınız İlaç Bulunmamaktadır!");
				}
			});
			//İlaç datası var ne yapıyoruz ?
			//cal_create();
			return false;
		}
	});
	return false;
}

function ilac_detay(sira, tarih) {
	/*Bu function da silinecek*/
	var dataa = JSON.parse(ilactakvimidata);
	ilac_html = '';
	sdata = geturlservice();
	urlService = sdata['urlService'];
	urlServiceImg = sdata['urlServiceImg'];
	div_cagir('#ilac_kullanim_detay');
	if (dataa['liste']['ilac_takvim'].length > 0) {
		for (a = 0; a < dataa['liste']['ilac_takvim'].length; a++) {
			data = dataa['liste']['ilac_takvim'][a];
			if (tarih == data['Tarih']) {
				if (data['Ilaclar'].length > 0) {
					count = 0;
					for (s = 0; s < data['Ilaclar'].length; s++) {
						idata = data['Ilaclar'][s];
						count = s;
						sey = '';
						if (count == sira) {
							if (idata['Sabah'] != '') {
								// sey+=' - '+idata['Sabah'];  
								if (idata['Kullanim'] == '') {
									sey += 'Sabah';
								} else {
									sey += '- Sabah';
								}
							}
							if (idata['Ogle'] != '') {
								// sey+=' - '+idata['Ogle']; 
								if (idata['Kullanim'] == '') {
									sey += 'Sabah';
								} else {
									sey += '- Sabah';
								}
							}
							if (idata['Aksam'] != '') {
								// sey+=' - '+idata['Aksam']; 
								if (idata['Kullanim'] == '') {
									sey += 'Akşam';
								} else {
									sey += '- Akşam';
								}
							}

							ilac_html += '<tr>';
							if (idata['Resim'] != '') {
								ilac_html += '<td rowspan="4" style="width: 110px;" align="center"><a class="ilac_resim" href="#" data-image-id="" data-toggle="gmodal" data-title="İlaç Adı :' + idata['Ilac'] + '" data-caption="EK :' + idata['Ilac'] + '" data-image="' + urlServiceImg + idata['Resim'] + '" data-target="#image-gallery"><img src="' + urlServiceImg + idata['Resim'] + '"  style="width:100px;" class="img-responsive" alt="" title=""/></td>';
							} else {
								ilac_html += '<td rowspan="4" style="width: 110px;" align="center"></td>';
							}
							secilen_tarih1 = secilen_tarih.replace('.', '_');
							secilen_tarih = secilen_tarih1.replace('.', '_');
							ilac_html += '<td style="color:#556470;font-weight:600;padding-top:10px;">İlaç Adı:</td><td style="color:#b3bfc7;">' + idata['Ilac'] + '</td><td rowspan="4" align="center" valign="middle">';
							if (idata['Video'] != '') {
								ilac_html += '<a onclick="video_ac(' + count + ',\'' + secilen_tarih + '\');" ><img width="48" height="48" src="img/video.png" alt="" title=""/></a>';
							}
							ilac_html += '<input type="hidden" name="ilac_kullanimi_gosteriliyor" id="ilac_kullanimi_gosteriliyor" value="1"/></td></tr>';
							ilac_html += '<tr><td style="color:#556470;font-weight:600;">Doz:</td><td style="color:#b3bfc7;">' + idata['Doz'] + '</td></tr>';
							ilac_html += '<tr><td style="color:#556470;font-weight:600;">Kullanımı:</td><td style="color:#b3bfc7;">' + idata['Kullanim'] + ' ' + sey + '</td></tr>';

							ilac_html += '<tr><td style="font-weight:600;color:#556470;">Açıklama:</td><td style="color:#b3bfc7;">' + idata['Aciklama'] + '</td></tr>';
							ilac_html += '<tr id="video_satir_' + count + '_' + secilen_tarih + '" style="padding-top:20px;background:transparent;display:none;"><td style="font-weight:600;color:#556470;" colspan="4"><video id="ilac_video_player_' + count + '_' + secilen_tarih + '" width="100%" controls>  <source src="' + urlServiceImg + idata['Video'] + '" type="video/mp4">  <source src="mov_bbb.ogg" type="video/ogg"></video></td></tr>';
							break;
						}
						count++;
					}

				}
				ilac_kullancakmi = 1;
				break;
			}
		}
	}
	$('#ilac_kullanim_detay .col-100').html('<table style="width:100%;">' + ilac_html + '</table>');
	loadGalleryIlac(true, 'a.ilac_resim', '#ilac_kullanim_detay .col-100');
}

function jinekoloji_bilgisi_goster(sira_no) {
	var dataa = JSON.parse(jinekolojidata);
	dr_hasta_detay_div_goster_gizle('#hasta_detayi_alt_blok_jinekoloji_bilgisi');
	htmlstr = '';
	for (a = 0; a < dataa['liste']['jinekoloji'].length; a++) {
		data = dataa['liste']['jinekoloji'][a];
		if (a == sira_no) {
			htmlstr += '<table style="border-bottom: solid 1px #000;background-color:#f4f3f8;width:100%;">';
			htmlstr += '<tr><td style="color:#000;font-weight:bold;width: 150px;">Doktoru:</td><td>' + data['Doktoru'] + '</td></tr>';
			// htmlstr+='<tr><td style="color:#000;font-weight:bold;">Gebelik Oluşumu:</td><td>'+data['GebelikOlusumu']+'</td></tr>';
			// htmlstr+='<tr><td style="color:#000;font-weight:bold;">ET Tarihi:</td><td>'+data['ETTarihi']+'</td></tr>';
			// htmlstr+='<tr><td style="color:#000;font-weight:bold;">Gebelik Haftası:</td><td>'+data['GebelikSonuc']+'</td></tr>';
			if (localStorage.getItem("hasta_login") != 1) {
				htmlstr += '<tr><td style="color:#000;font-weight:bold;">Anamnez:</td><td>' + data['Anamnez'] + '</td></tr>';
			}
			htmlstr += '<tr><td style="color:#000;font-weight:bold;">SAT:</td><td>' + data['SAT'] + '</td></tr>';
			htmlstr += '<tr><td style="color:#000;font-weight:bold;">Adet Düzeni:</td><td>' + data['AdetDuzeni'] + '</td></tr>';
			htmlstr += '<tr><td style="color:#000;font-weight:bold;">Karyotip:</td><td>' + data['Karyotip'] + '</td></tr>';
			htmlstr += '<tr><td style="color:#000;font-weight:bold;">Geçirilmiş Op:</td><td>' + data['GecirilmisOP'] + '</td></tr>';
			htmlstr += '<tr><td style="color:#000;font-weight:bold;">Sist.Hastalık:</td><td>' + data['SistHastalik'] + '</td></tr>';
			htmlstr += '<tr><td style="color:#000;font-weight:bold;">Kull.İlaç:</td><td>' + data['KullIlac'] + '</td></tr>';
			htmlstr += '<tr><td style="color:#000;font-weight:bold;">Alerji:</td><td>' + data['Alerji'] + '</td></tr>';
			htmlstr += '<tr><td style="color:#000;font-weight:bold;">Kilo,Boy,BMI:</td><td>' + data['KiloBoyBMI'] + '</td></tr>';
			if (localStorage.getItem("hasta_login") != 1) {
				htmlstr += '<tr><td style="color:#000;font-weight:bold;">Önemli Notlar:</td><td>' + data['OnemliNotlar'] + '</td></tr>';
			}
			htmlstr += '</table>';
			htmlstr += '<table style="border-bottom: solid 1px #000;background-color:#fbd1ee;width:100%;">';
			if (data['USGler'].length > 0) {
				htmlstr += '<tr><td style="color:#c4cd4c4;">USG Bilgileri</td><td> </td></tr>';
				for (s = 0; s < data['USGler'].length; s++) {
					datausg = data['USGler'][s];
					htmlstr += '<tr><td style="color:#c4cd4c4;">USG ' + s + '</td><td> </td></tr>';
					htmlstr += '<tr><td style="color:#000;font-weight:bold;">Tarih :</td><td>' + datausg['UsgTarih'] + '</td></tr>';
					htmlstr += '<tr><td style="color:#000;font-weight:bold;">Uterus :</td><td>' + datausg['UsgUterus'] + '</td></tr>';
					htmlstr += '<tr><td style="color:#000;font-weight:bold;">Endometrium :</td><td>' + datausg['UsgEndometrium'] + '</td></tr>';
					htmlstr += '<tr><td style="color:#000;font-weight:bold;">R.O. :</td><td>' + datausg['UsgROver'] + '</td></tr>';
					htmlstr += '<tr><td style="color:#000;font-weight:bold;">L.O. :</td><td>' + datausg['UsgLOver'] + '</td></tr>';
					htmlstr += '<tr><td style="color:#000;font-weight:bold;">Açıklama:</td><td>' + datausg['UsgAciklama'] + '</td></tr>';
				}
			}
			// #c8f1e1
			// htmlstr+='<tr style="background-color:#c8f1e1;"><td style="color:#000;font-weight:bold;">2\'li Test :</td><td>'+data['IkiliTest']+'</td></tr>';
			// htmlstr+='<tr style="background-color:#c8f1e1;"><td style="color:#000;font-weight:bold;">Üçlü Test :</td><td>'+data['UcluTest']+'</td></tr>';
			htmlstr += '<tr style="background-color:#c8f1e1;"><td style="color:#000;font-weight:bold;">Ayrıntılı USG :</td><td>' + data['AyrintiliUSG'] + '</td></tr>';
			htmlstr += '<tr style="background-color:#c8f1e1;"><td style="color:#000;font-weight:bold;">Şeker Yükleme :</td><td>' + data['SekerYukleme'] + '</td></tr>';
			htmlstr += '<tr style="background-color:#c8f1e1;"><td style="color:#000;font-weight:bold;">Parasentez :</td><td>' + data['Parasentez'] + '</td></tr>';
			htmlstr += '<tr style="background-color:#c8f1e1;"><td style="color:#000;font-weight:bold;">Amniyosentez :</td><td>' + data['Amniyosentez'] + '</td></tr>';
			htmlstr += '<tr style="background-color:#c8f1e1;"><td style="color:#000;font-weight:bold;">Serklaj :</td><td>' + data['Serklaj'] + '</td></tr>';
			htmlstr += '<tr style="background-color:#c8f1e1;"><td style="color:#000;font-weight:bold;">Redüksiyon :</td><td>' + data['Reduksiyon'] + '</td></tr>';


			htmlstr += '</table>';
			// htmlstr+='<table style="border-bottom: solid 1px #000;background-color:#fcaee1;width:100%;">';
			// htmlstr+='<tr><td style="color:#000;font-weight:bold;">Sonuç :</td><td>'+data['GebelikSonuc']+'</td></tr>';
			// htmlstr+='<tr><td style="color:#000;font-weight:bold;">Sonuç Tarihi :</td><td>'+data['IkiliTest']+'</td></tr>';
			// htmlstr+='<tr><td style="color:#000;font-weight:bold;">Doğum Haftası :</td><td>'+data['DogumHaftasi']+'</td></tr>';
			// htmlstr+='<tr><td style="color:#000;font-weight:bold;">Gebelik Sayısı :</td><td>'+data['GebelikSayisi']+'</td></tr>';
			// htmlstr+='<tr><td style="color:#000;font-weight:bold;">Doğum Şekli :</td><td>'+data['DogumSekli']+'</td></tr>';
			// htmlstr+='<tr><td style="color:#000;font-weight:bold;">Doğum Hastanesi :</td><td>'+data['DogumHastanesi']+'</td></tr>';
			// htmlstr+='<tr><td style="color:#000;font-weight:bold;">Doğum Doktoru :</td><td>'+data['DogumDoktoru']+'</td></tr>';
			// htmlstr+='</table>';
			$('#hasta_detayi_alt_blok_jinekoloji_bilgisi').html(htmlstr + '');
			break;

		}
	}
}

function cerrahi_bilgisi_goster(sira_no) {
	var dataa = JSON.parse(cerrahidata);
	dr_hasta_detay_div_goster_gizle('#hasta_detayi_alt_blok_cerrahi_bilgisi');
	htmlstr = '';
	for (a = 0; a < dataa['liste']['gebe_izleme'].length; a++) {
		data = dataa['liste']['gebe_izleme'][a];
		if (a == sira_no) {
			htmlstr += '<table style="border-bottom: solid 1px #000;background-color:#f4f3f8;width:100%;">';
			htmlstr += '	<tr><td style="color:#000;font-weight:bold;">Form No:</td><td>' + data['FormNo'] + '</td></tr>';
			htmlstr += '	<tr><td style="color:#000;font-weight:bold;">Form Tarihi:</td><td>' + data['FormTarihi'] + '</td></tr>';
			htmlstr += '	<tr><td style="color:#000;font-weight:bold;width: 150px;">Doktoru:</td><td>' + data['Doktoru'] + '</td></tr>';
			htmlstr += '	<tr><td style="color:#000;font-weight:bold;">Başlık:</td><td>' + data['Baslik'] + '</td></tr>';
			htmlstr += '	<tr><td style="color:#000;font-weight:bold;">Açıklama:</td><td>' + data['Aciklama'] + '</td></tr>';
			htmlstr += '	<tr><td style="color:#000;font-weight:bold;">İşlemler:</td><td>' + data['Islemler'] + '</td></tr>';
			htmlstr += '</table>';
			// alert('urada');
			$('#hasta_detayi_alt_blok_cerrahi_bilgisi').html(htmlstr);
			break;
		}
	}
}

function getHastaOzeti(hasta_id) {
	sdata = geturlservice();
	urlService = sdata['urlService'];
	url = urlService + 'mobil_hastaozet.aspx?h=' + hasta_id;
	getRequest(url, function (hastadata) {
		if (hastadata.responseText != '') {
			var dataozet = JSON.parse(hastadata.responseText);
			donmus_bilgisi = dataozet['liste']['DonmusBilgisi'];
			console.log ("--------- hasta ozet donmuş bilgisi:"+donmus_bilgisi);
			$('#dr_hasta_detay_donmus_data').html(donmus_bilgisi);
			$('#dr_hasta_detay_donmus_dis').show();
			
			TanilarKadin = dataozet['liste']['TanilarKadin'];
			TanilarErkek = dataozet['liste']['TanilarErkek'];
			InfertiliteDoktoru = dataozet['liste']['InfertiliteDoktoru'];
			OnemliNotlarKadin = dataozet['liste']['OnemliNotlarKadin'];
			OnemliNotlarErkek = dataozet['liste']['OnemliNotlarErkek'];
			if (OnemliNotlarKadin != '') {
				onemli_notlar = OnemliNotlarKadin;
			}
			if (OnemliNotlarErkek != '') {
				onemli_notlar = OnemliNotlarErkek;
			}

			tanilar = '';
			if (TanilarKadin != '') {
				tanilar = TanilarKadin;
			}
			if (TanilarErkek != '') {
				tanilar = TanilarErkek;
			}
			$('#dr_hasta_detay_tanilar').html(tanilar);
			$('#dr_hasta_detay_doktor_adi').html(InfertiliteDoktoru);
			$('#dr_hasta_detay_onemli_notlar').html(onemli_notlar);
			return false;
		}else{
			$('#dr_hasta_detay_donmus_dis').hide();
		}
	});
}

function getUsgBilgisi(hasta_id) {
	//Burası doktorda kullanılıyor olabilir
	sdata = geturlservice();
	urlService = sdata['urlService'];
	urlServiceImg = sdata['urlServiceImg'];
	url = urlService + 'mobil_usg_resimliste.aspx?h=' + hasta_id;
	htmlstr = '';
	usg_html_str = '';
	getRequest(url, function (hastadata) {
		var dataa = JSON.parse(hastadata.responseText);
		usgdata = hastadata.responseText;
		if (dataa['liste']['usg'].length == 0) {
			$('#dr_hasta_detay_hasta_usg').attr('onclick', ''); //Buton tıklanmasın gebelik detayı yok ise
			return false;
		} else {
			for (s = 0; s < dataa['liste']['usg'].length; s++) {
				data = dataa['liste']['usg'][s];
				// İlk 2 resmi göster;
				imghtml = '';
				if (s < 2) {
					imghtml = '<img class="img-responsive" style="max-width:200px;" src="' + urlServiceImg + data['Resim'] + '" alt="' + data['MuayeneTarih'] + ' - ' + data['GebelikHaftasi'] + '" title="' + data['MuayeneTarih'] + ' - ' + data['GebelikHaftasi'] + '"/>';
				}
				usg_html_str += '<tr><td><a class="ultrs_link" href="#" data-image-id="" data-toggle="gmodal" data-title="' + data['MuayeneTarih'] + ' - ' + data['GebelikHaftasi'] + '" data-caption="' + data['MuayeneTarih'] + ' - ' + data['GebelikHaftasi'] + '" data-image="' + urlServiceImg + data['Resim'] + '" data-target="#image-gallery">' + data['MuayeneTarih'] + ' - ' + data['GebelikHaftasi'] + '<br>' + imghtml + '</a></td></tr>';
			}
			onceki_usg = $('#dr_hasta_detay_hasta_usg_sayisi').html();
			if (parseInt(onceki_usg) > 0) {
				onceki_usg = parseInt(onceki_usg) + dataa['liste']['usg'].length;
			} else {
				onceki_usg = dataa['liste']['usg'].length
			}
			$('#dr_hasta_detay_hasta_usg_sayisi').html(onceki_usg);
			if (usg_html_str != '') {
				//Boş gelmemesi lazım 
				$('#hasta_detayi_alt_blok_usg_izleme').html('<table class="table table-hover">' + usg_html_str + '</table>');
			}
		}
	});
}

function getGebeUsgBilgisi(hasta_id, nereden) {
	sdata = geturlservice();
	urlService = sdata['urlService'];
	urlServiceImg = sdata['urlServiceImg'];
	url = urlService + 'mobil_usg_resimliste.aspx?h=' + hasta_id;
	htmlstr = '';
	usg_html_str = '';
	getRequest(url, function (hastadata) {
		var dataa = JSON.parse(hastadata.responseText);
		usgdata = hastadata.responseText;
		if (dataa['liste']['usg'].length == 0) {
			// $('#dr_hasta_detay_hasta_usg').attr('onclick','');//Buton tıklanmasın gebelik detayı yok ise
			usg_html_str = '<tr><td><div class="alert alert-danger"><b>Uyarı:</b> Gebe Usg Bilgisi Bulunamadı!</div></td></tr>';
			//Boş gelmemesi lazım
			$('#hasta_detayi_ultrason_menu #kan_tahlili_table').html(usg_html_str);
			$('#hasta_detayi_ultrason_menu #kan_tahlili_table').show();
			$('#hasta_detayi_ultrason_menu #idrar_tahlili_table').hide();
			return false;
		} else {
			for (s = 0; s < dataa['liste']['usg'].length; s++) {
				data = dataa['liste']['usg'][s];
				// İlk 2 resmi göster;
				imghtml = '';
				// if(s<2){
				imghtml = '<img class="img-responsive" style="max-width:200px;" src="' + urlServiceImg + data['Resim'] + '" alt="' + data['MuayeneTarih'] + ' - ' + data['GebelikHaftasi'] + '" title="' + data['MuayeneTarih'] + ' - ' + data['GebelikHaftasi'] + '"/>';
				// }
				// usg_html_str += '<tr><td><a class="ultrs_link" href="#" data-image-id="" data-toggle="gmodal" data-title="' + data['MuayeneTarih'] + ' - ' + data['GebelikHaftasi'] + '" data-caption="' + data['MuayeneTarih'] + ' - ' + data['GebelikHaftasi'] + '" data-image="' + urlServiceImg + data['Resim'] + '" data-target="#image-gallery">' + data['MuayeneTarih'] + ' - ' + data['GebelikHaftasi'] + '<br>' + imghtml + '</a></td></tr>'; 
				usg_html_str += "<tr><td><a class=\"external\" onclick=\"yeni_sekmede_ac('" + urlServiceImg + data['Resim'] + "')\">" + data['MuayeneTarih'] + " - " + data['GebelikHaftasi'] + "<br>" + imghtml + "</a></td></tr>";
			}
			if (nereden == undefined) {
				onceki_usg = $('#dr_hasta_detay_hasta_usg_sayisi').html();
				if (parseInt(onceki_usg) > 0) {
					onceki_usg = parseInt(onceki_usg) + dataa['liste']['usg'].length;
				} else {
					onceki_usg = dataa['liste']['usg'].length
				}
				$('#dr_hasta_detay_hasta_usg_sayisi').html(onceki_usg);
			}

			if (usg_html_str != '') {
				//Boş gelmemesi lazım 
				$('#hasta_detayi_ultrason_menu #kan_tahlili_table').html(usg_html_str);
				loadGalleryIlac(true, 'a.ultrs_link', '#hasta_detayi_ultrason_menu #kan_tahlili_table');
				$('#hasta_detayi_ultrason_menu #kan_tahlili_table').show();
				$('#hasta_detayi_ultrason_menu #idrar_tahlili_table').hide();
			}
		}
	});
}

function getJnklUsgBilgisi(hasta_id, nereden) {
	/* BU FUNCTION SİLİNECEK*/
	sdata = geturlservice();
	urlService = sdata['urlService'];
	urlServiceImg = sdata['urlServiceImg'];
	url = urlService + 'mobil_usg_jnkl_resimliste.aspx?h=' + hasta_id;
	htmlstr = '';
	usg_html_str = '';
	getRequest(url, function (hastadata) {
		var dataa = JSON.parse(hastadata.responseText);
		jusgdata = hastadata.responseText;
		if (dataa['liste']['usg'].length == 0) {
			// $('#dr_hasta_detay_hasta_jnkl').attr('onclick','');//Buton tıklanmasın gebelik detayı yok ise
			usg_html_str = '<tr><td><div class="alert alert-danger"><b>Uyarı:</b> Jnkl Usg Bilgisi Bulunamadı!</div></td></tr>';
			//Boş gelmemesi lazım
			$('#hasta_detayi_ultrason_menu #idrar_tahlili_table').html(usg_html_str);
			$('#hasta_detayi_ultrason_menu #idrar_tahlili_table').show();
			$('#hasta_detayi_ultrason_menu #kan_tahlili_table').hide();
			return false;
		} else {
			for (s = 0; s < dataa['liste']['usg'].length; s++) {
				data = dataa['liste']['usg'][s];
				// İlk 2 resmi göster;
				imghtml = '';
				if (s < 2 || 1 == 1) {
					imghtml = '<img class="img-responsive" style="max-width:200px;" src="' + urlServiceImg + data['Resim'] + '" alt="' + data['MuayeneTarih'] + '" title="' + data['MuayeneTarih'] + '"/>';
				}
				// usg_html_str+='<tr><td><a class="ultrs_link" href="#" data-image-id="" data-toggle="gmodal" data-title="'+data['MuayeneTarih']+'" data-caption="'+data['MuayeneTarih']+'" data-image="'+urlServiceImg+data['Resim']+'" data-target="#image-gallery">'+data['MuayeneTarih']+'<br>'+imghtml+'</a></td></tr>';
				usg_html_str += "<tr><td><a class=\"external\" onclick=\"yeni_sekmede_ac('" + urlServiceImg + data['Resim'] + "')\">" + data['MuayeneTarih'] + "<br>" + imghtml + "</a></td></tr>";

			}
			if (nereden == undefined) {
				onceki_usg = $('#dr_hasta_detay_hasta_usg_sayisi').html();
				if (parseInt(onceki_usg) > 0) {
					onceki_usg = parseInt(onceki_usg) + dataa['liste']['usg'].length;
				} else {
					onceki_usg = dataa['liste']['usg'].length
				}
				$('#dr_hasta_detay_hasta_usg_sayisi').html(onceki_usg);
			}
			if (usg_html_str != '') {
				//Boş gelmemesi lazım 
				$('#hasta_detayi_ultrason_menu #kan_tahlili_table').html(usg_html_str);
				loadGalleryIlac(true, 'a.ultrs_link', '#hasta_detayi_ultrason_menu #kan_tahlili_table');
				$('#hasta_detayi_ultrason_menu #kan_tahlili_table').show();
				$('#hasta_detayi_ultrason_menu #idrar_tahlili_table').hide();
				// $('#hasta_detayi_alt_blok_jnkl_izleme').html('<table class="table table-hover">'+usg_html_str+'</table>');
			}
		}
	});
}

function getHastaDetayiAnamez(hasta_id) {
	sdata = geturlservice();
	urlService = sdata['urlService'];
	// url = urlService + 'mobil_infertilite.aspx?h=' + hasta_id;
	url = urlService + 'mobil_ui_infertilite.aspx?h=' + hasta_id;
	htmlstr = '';
	gebeizleme_html_str = '';
	getRequest(url, function (hastadata) {
		// var data = JSON.parse(hastadata.responseText);
		// anamnezdata = hastadata.responseText;
		anamnez_html_str = '';
		if (hastadata.responseText == '') {
			// $('#dr_hasta_detay_anamez').attr('onclick','');//Buton tıklanmasın gebelik detayı yok ise
			alert("ANAMNEZ Bilgisi Yok!");
			return false;
		} else {
			dr_hasta_detay_div_goster_gizle('#hasta_detayi_anamez_bilgisi');
			anamnez_html_str=hastadata.responseText;
			// hastadata = data['liste'];
			// anamnez_html_str += '		<div class="col-100" style="background:#daeef3 none repeat scroll 0 0!important;">';
			// anamnez_html_str += '			<span style="float: left; padding-left: 0px; text-align: left; padding-right: 5px;font-weight:600">Önemli Notlar: </span>';
			// anamnez_html_str += '			<div style="float:left;">';
			// anamnez_html_str += '				' + hastadata['OnemliNotlar'] + '';
			// anamnez_html_str += '			</div>';
			// anamnez_html_str += '		</div><div id="clear"></div>';
			// anamnez_html_str += '		<div class="col-100" style="background:#daeef3 none repeat scroll 0 0!important;">';
			// anamnez_html_str += '			<span style="float: left; padding-left: 0px; text-align: left; padding-right: 5px;font-weight:600">Genel Notlar: </span>';
			// anamnez_html_str += '			<div style="float:left;">';
			// anamnez_html_str += '				' + hastadata['Dusunceler'] + '';
			// anamnez_html_str += '			</div>';
			// anamnez_html_str += '		</div><div id="clear"></div>';
			// anamnez_html_str += '		<div class="col-100" style="background:#c8f1e1 none repeat scroll 0 0!important;padding-top:5px;padding-bottom:5px;">';

			// anamnez_html_str += '		<table class=""><tr style="color:#000;font-weight: 600"><td>G</td><td>P</td><td>A</td><td>C</td> <td>E</td></tr><tr><td>' + hastadata['InfertiliteG'] + '</td><td>' + hastadata['InfertiliteP'] + '</td><td>' + hastadata['InfertiliteA'] + '</td><td>' + hastadata['InfertiliteC'] + '</td><td>' + hastadata['InfertiliteE'] + '</td></tr></table>';
			// anamnez_html_str += '</div>';
			// anamnez_html_str += '<table style="background-color:#f08481;width:100%;">';
			// anamnez_html_str += '	<tr><td style="width:200px;"> </td><td> </td></tr>';
			// anamnez_html_str += '	<tr><td style="color:#000;font-weight:bold;">Evlilik Süresi :</td><td>' + hastadata['EvlilikSuresi'] + '</td></tr>';
			// anamnez_html_str += '	<tr><td style="color:#000;font-weight:bold;">Meslek :</td><td>' + hastadata['BayanMeslek'] + '</td></tr>';
			// anamnez_html_str += '	<tr><td style="color:#000;font-weight:bold;">Anamnezi :</td><td>' + hastadata['Anamnez'] + '</td></tr>';
			// anamnez_html_str += '	<tr><td style="color:#000;font-weight:bold;">Canlı Doğum :</td><td>' + hastadata['CanliDogum'] + '</td></tr>';
			// anamnez_html_str += '	<tr><td style="color:#000;font-weight:bold;">Canlı Doğum Sayısı:</td><td>' + hastadata['CanliDogumSayi'] + '</td></tr>';
			// anamnez_html_str += '	<tr><td style="color:#000;font-weight:bold;">Canlı Doğum Deger:</td><td>' + hastadata['CanliDogumDeger'] + '</td></tr>';
			// anamnez_html_str += '	<tr><td style="color:#000;font-weight:bold;">Adet Düzeni :</td><td>' + hastadata['AdetDuzensiz'] + '</td></tr>';
			// anamnez_html_str += '	<tr><td><table style="width:100%;"><tr style="color:#000;font-weight:bold;"><td>Periyod</td><td>Gün</td><td>Ped</td></tr><tr style="color:#000;"><td>' + hastadata['AdetDuzeniPeriyod'] + '</td><td>' + hastadata['AdetDuzeniGun'] + '</td><td>' + hastadata['AdetDuzeniPed'] + '</td></tr><tr style="color:#000;font-weight:bold;"><td>Kilo</td><td>Boy</td><td>BMI</td></tr><tr style="color:#000;"><td>' + hastadata['BayanKilo'] + '</td><td>' + hastadata['BayanBoy'] + '</td><td>' + hastadata['BayanBMI'] + '</table></td></tr>';
			// anamnez_html_str += '	<tr><td style="color:#000;font-weight:bold;">Dismenore :</td><td>' + hastadata['BayanDismenore'] + '</td></tr>';
			// anamnez_html_str += '	<tr><td style="color:#000;font-weight:bold;">Disparoni :</td><td>' + hastadata['BayanDisparoni'] + '</td></tr>';
			// anamnez_html_str += '	<tr><td style="color:#000;font-weight:bold;">Hirsutismus :</td><td>' + hastadata['BayanHirsutismus'] + '</td></tr>';
			// anamnez_html_str += '	<tr><td style="color:#000;font-weight:bold;">Galaktore :</td><td>' + hastadata['BayanGalaktore'] + '</td></tr>';
			// anamnez_html_str += '	<tr><td style="color:#000;font-weight:bold;">TBC :</td><td>' + hastadata['BayanTBC'] + '</td></tr>';
			// sistematik_hastalik = '';
			// if (hastadata['BayanSisHastalik'] != '') {
				// sistematik_hastalik = hastadata['BayanSisHastalik'];
			// }
			// if (hastadata['BaySisHastalik'] != '') {
				// sistematik_hastalik = hastadata['BaySisHastalik'];
			// }
			// anamnez_html_str += '	<tr><td style="color:#000;font-weight:bold;">Sistemik Hastalık :</td><td>' + sistematik_hastalik + '</td></tr>';
			// anamnez_html_str += '	<tr><td style="color:#000;font-weight:bold;">Akraba Evliliği :</td><td>' + hastadata['BayanAkrabaEvliligi'] + '</td></tr>';
			// operasyon = '';
			// if (hastadata['BayanOperasyon'] != '') {
				// operasyon = hastadata['BayanOperasyon'];
			// }
			// if (hastadata['BayOperasyon'] != '') {
				// operasyon = hastadata['BayOperasyon'];
			// }
			// anamnez_html_str += '	<tr><td style="color:#000;font-weight:bold;">Geçirilmiş Operasyon :</td><td>' + operasyon + '</td></tr>';


			// anamnez_html_str += '	<tr><td style="color:#000;font-weight:bold;">Kanama Diyeti :</td><td>' + hastadata['BayanKanamaDiyatezi'] + '</td></tr>';
			// ilac_kullanimi = '';
			// if (hastadata['BayanIlacKullanimi'] != '') {
				// ilac_kullanimi = hastadata['BayanIlacKullanimi'];
			// }
			// if (hastadata['BayIlacKullanimi'] != '') {
				// ilac_kullanimi = hastadata['BayIlacKullanimi'];
			// }
			// anamnez_html_str += '	<tr><td style="color:#000;font-weight:bold;">Kullandığı İlaç :</td><td>' + ilac_kullanimi + '</td></tr>';
			// sigara_kullanimi = '';
			// if (hastadata['BayanSigara'] != '') {
				// sigara_kullanimi = hastadata['BayanSigara'];
			// }
			// if (hastadata['BaySigara'] != '') {
				// sigara_kullanimi = hastadata['BaySigara'];
			// }
			// anamnez_html_str += '	<tr><td style="color:#000;font-weight:bold;">Sigara / Gün :</td><td>' + sigara_kullanimi + '</td></tr>';
			// alerji = '';
			// if (hastadata['BayanAlerji'] != '') {
				// alerji = hastadata['BayanAlerji'];
			// }
			// if (hastadata['BayAlerji'] != '') {
				// alerji = hastadata['BayAlerji'];
			// }
			// anamnez_html_str += '	<tr><td style="color:#000;font-weight:bold;">Alerji :</td><td>' + alerji + '</td></tr>';
			// alkol = '';
			// if (hastadata['BayanAlkol'] != '') {
				// alkol = hastadata['BayanAlkol'];
			// }
			// if (hastadata['BayAlkol'] != '') {
				// alkol = hastadata['BayAlkol'];
			// }
			// anamnez_html_str += '	<tr><td style="color:#000;font-weight:bold;">Alkol :</td><td>' + alkol + '</td></tr>';

			// anamnez_html_str += '	<tr><td style="color:#000;font-weight:bold;">HSG :</td><td>' + hastadata['HSG'] + '</td></tr>';

			// hsgData = hastadata['HSGBilgileri'];
			// if (hsgData.length > 0) {
				// for(s=0; s<hsgData.length; s++){//sanıyorsam tek bir şey

				// anamnez_html_str += '	<tr><td style="color:#000;font-weight:bold;">Tarih :</td><td>' + hsgData[0]['Tarih'] + '</td></tr>';
				// anamnez_html_str += '	<tr><td style="color:#000;font-weight:bold;">Açıklama :</td><td>' + hsgData[0]['Aciklama'] + '</td></tr>';
				// }
			// }

			// anamnez_html_str += '	<tr><td style="color:#000;font-weight:bold;">Kan Grubu :</td><td>' + hastadata['BayanKanGrubu'] + '</td></tr>';
			// anamnez_html_str += '	<tr><td style="color:#000;font-weight:bold;" colspan="2" >Rh Uyuşmazlığı :  <span style="color:#ff0000" id="rs_uyusmaszligi_yanan_sonen">' + hastadata['RHUyusmazligi'] + '</span></td></tr>';
			// anamnez_html_str += '</table>';
			// anamnez_html_str += '<table style="background-color:#66f5fa;width:100%;">';
			// anamnez_html_str += '	<tr><td style="color:#000;font-weight:bold;">Sistematik Hastalık :</td><td>' + sistematik_hastalik + '</td></tr>';
			// anamnez_html_str += '	<tr><td style="color:#000;font-weight:bold;">Kullandığı İlaç :</td><td>' + ilac_kullanimi + '</td></tr>';
			// anamnez_html_str += '	<tr><td style="color:#000;font-weight:bold;">Sigara / Gün :</td><td>' + sigara_kullanimi + '</td></tr>';
			// anamnez_html_str += '	<tr><td style="color:#000;font-weight:bold;">Alkol :</td><td>' + alkol + '</td></tr>';
			// anamnez_html_str += '	<tr><td style="color:#000;font-weight:bold;">Alerji :</td><td>' + alerji + '</td></tr>';
			// anamnez_html_str += '	<tr><td style="color:#000;font-weight:bold;">Karyotip :</td><td>' + hastadata['BayKaryotip'] + '</td></tr>';
			// anamnez_html_str += '	<tr><td style="color:#000;font-weight:bold;">Y Delasyon :</td><td>' + hastadata['BayYDelasyon'] + '</td></tr>';
			// anamnez_html_str += '</table>';
			// anamnez_html_str += '<table style="background-color:#fba934;width:100%;">';
			// anamnez_html_str += '	<tr><td style="width:200px;">Semen Analizleri :</td><td> </td></tr>';
			// anamnez_html_str += '	<tr><td style="width:200px;height:10px;"></td><td></td></tr>';
			// semenAnalData = hastadata['SemenAnalizleri'];
			// if (semenAnalData.length > 0) {
				// for (l = 0; l < semenAnalData.length; l++) {
					// sdata = semenAnalData[l];
					// anamnez_html_str += '	<tr><td style="color:#000;font-weight:bold;">Tarih :</td><td>' + sdata['Tarih'] + '</td></tr>';
					// anamnez_html_str += '	<tr><td style="color:#000;font-weight:bold;">Merkez :</td><td>' + sdata['Yer'] + '</td></tr>';
					// anamnez_html_str += '	<tr><td style="color:#000;font-weight:bold;">Volum :</td><td>' + sdata['Volum'] + '</td></tr>';
					// anamnez_html_str += '	<tr><td style="color:#000;font-weight:bold;">Kons :</td><td>' + sdata['Konsantrasyon'] + '</td></tr>';
					// anamnez_html_str += '	<tr><td style="color:#000;font-weight:bold;">Prog.Moto :</td><td>' + sdata['ProgMotilite'] + '</td></tr>';
					// anamnez_html_str += '	<tr><td style="color:#000;font-weight:bold;">Morf :</td><td>' + sdata['Morfoloji'] + '</td></tr>';
					// anamnez_html_str += '	<tr style="border-bottom:1px solid #000;"><td style="color:#000;font-weight:bold;">Notlar :</td><td>' + sdata['Notlar'] + '</td></tr>';
				// }
			// }


			// anamnez_html_str += '</table>';
			$('#hasta_detayi_anamez_bilgisi').html(anamnez_html_str);
		}
	});
}
var callbackTakvim = function(buttonIndex) {
    setTimeout(function() {
               debugLog('button index clicked: ' + buttonIndex);
               
               if (buttonIndex==1) {
               
               takvime_ekle_inner();
               }
               if (buttonIndex==2) {
               
               cal_create();
               }
               if (buttonIndex==3) {
               
               window.plugins.calendar.openCalendar();
               }
               
               });
};
function takvime_ekle(){
    if (!app) {
        return; // app değilse yapma
        if(confirm('Cihazınıza İlaç Kullanımı İle İlgili Hatırlatma Eklemek/Güncellemek İstiyormusunuz?')){
            takvime_ekle_inner();
        }
    }
    else {
        var options = {
            'androidTheme' : window.plugins.actionsheet.ANDROID_THEMES.THEME_HOLO_LIGHT,
            'title': 'Tüm ilaç bilgileri takviminize eklensin mi?',
            'buttonLabels': ['Takvime Ekle','Takvimi Temizle','Takvimi Göster'],
            'addCancelButtonWithLabel': 'İptal',
            'androidEnableCancelButton' : true,
            'winphoneEnableCancelButton' : true,
        };
        window.plugins.actionsheet.show(options, callbackTakvim);
    }
    //    
        
}
function takvime_ekle_inner(){
        cal_create();
        var myCounter=0;
        var myProgress=0;
		var dataa = JSON.parse(ilactakvimidata); 
		for (a = 0; a < dataa['liste']['ilac_takvim'].length; a++) {
			data = dataa['liste']['ilac_takvim'][a];
			ilac_date=data['Tarih'];
			ilac_date=ilac_date.replace('.','-');
			now=getdate(1);
			if(!ComparaDate(now,ilac_date) ){
				if (data['Ilaclar'].length > 0) {
				count = 0;
					for (s = 0; s < data['Ilaclar'].length; s++) {
						idata = data['Ilaclar'][s];
						sabah='';
						ogle='';
						aksam='';
						saat='';
                        
                        ilac_adi=idata['Ilac'];
                        ilac_doz=idata['Doz'];
                        ilac_kullanim=idata['Kullanim'];
                        ilac_aciklama=idata['Aciklama'];
                        myNote='İlaç Adı :'+ilac_adi;
                        myNote+=' İlaç Doz :'+ilac_doz; 
                        myNote+=' İlaç Kullanimi :'+ilac_kullanim;
                        myNote+=' İlaç Aciklama :'+ilac_aciklama; 

                        var sdate=data['Tarih'].split('.');
                        
                        if (idata['Sabah']!= '') {
							sabah=idata['Sabah'];
							saat=idata['Sabah'];
                            myNote+=' İlaç Saat :'+saat; 
                            if (saat!="" && saat!=undefined) {
                                
                                var ssaat=saat.split(':');
                                var dk=parseInt(ssaat[1])+5;
                                var sTakvimStart =new Date(sdate[2],sdate[1]-1,sdate[0],ssaat[0],ssaat[1],0,0,0);
                                var sTakvimEnd =new Date(sdate[2],sdate[1]-1,sdate[0],ssaat[0],dk,0,0,0);   
                                myCounter++;
                                //var timeoutint=(a+1)*1000 + (s+1)*500 +500;
                                var timeoutint=myCounter*500;
                                debugLog('ilaç data: tarih:'+data['Tarih']+" saat:"+saat +" timeout:"+timeoutint);
                                var params=new Array();
                                params.push(sTakvimStart);params.push(sTakvimEnd);params.push(myNote);params.push(ilac_adi);
                                function trap(obj) {
                                    function exec() {
                                        
                                        cal_event(obj[0],obj[1],obj[2],obj[3]);
                                        var container = $$('.takvim-progressbar-load-hide p:first-child');
                                        myApp.showProgressbar(container, 0);
                                        myProgress=myProgress+(100/myCounter);
                                        debugLog("********************** ilaç data: in Timeout myCounter:"+myCounter+";myProgress:"+myProgress);
                                        if (myProgress<99) {
                                        myApp.setProgressbar(container, myProgress);
                                        }
                                        else {
                                            myApp.hideProgressbar(container);
                                        }
                                    }
                                    return exec;
                                }
                                setTimeout(trap(params),timeoutint);
                                //cal_event(sTakvimStart,sTakvimEnd,"testttt");
                            }
						}
						if (idata['Ogle']!= '') {
							ogle=idata['Ogle'];
							saat=idata['Ogle'];
                            myNote+=' İlaç Saat :'+saat; 
                            
                            if (saat!="" && saat!=undefined) {
                                
                                var ssaat=saat.split(':');
                                var dk=parseInt(ssaat[1])+5;
                                var sTakvimStart =new Date(sdate[2],sdate[1]-1,sdate[0],ssaat[0],ssaat[1],0,0,0);
                                var sTakvimEnd =new Date(sdate[2],sdate[1]-1,sdate[0],ssaat[0],dk,0,0,0);                                  
                                myCounter++;
                                //var timeoutint=(a+1)*1000 + (s+1)*500 +500;
                                var timeoutint=myCounter*500;
                                debugLog('ilaç data: tarih:'+data['Tarih']+" saat:"+saat +" timeout:"+timeoutint);
                                
                                var params=new Array();
                                params.push(sTakvimStart);params.push(sTakvimEnd);params.push(myNote);params.push(ilac_adi);
                                function trap(obj) {
                                    function exec() {
                                        cal_event(obj[0],obj[1],obj[2],obj[3]);
                                        var container = $$('.takvim-progressbar-load-hide p:first-child');
                                        myApp.showProgressbar(container, 0);
                                        myProgress=myProgress+(100/myCounter);
                                        debugLog("********************** ilaç data: in Timeout myCounter:"+myCounter+";myProgress:"+myProgress);
                                        if (myProgress<99) {
                                            myApp.setProgressbar(container, myProgress);
                                        }
                                        else {
                                            myApp.hideProgressbar(container);
                                        }                                      
                                    }
                                    return exec;
                                }
                                setTimeout(trap(params),timeoutint);
                                //cal_event(sTakvimStart,sTakvimEnd,"testttt");
                            }
                            
						}
						if (idata['Aksam']!= '') {
							aksam=idata['Aksam'];
							saat=idata['aksam'];
                            myNote+=' İlaç Saat :'+saat; 
                            
                            if (saat!="" && saat!=undefined) {
                                
                                var ssaat=saat.split(':');
                                
                                var dk=parseInt(ssaat[1])+5;
                                var sTakvimStart =new Date(sdate[2],sdate[1]-1,sdate[0],ssaat[0],ssaat[1],0,0,0);
                                var sTakvimEnd =new Date(sdate[2],sdate[1]-1,sdate[0],ssaat[0],dk,0,0,0);                                
                                myCounter++;
                                //var timeoutint=(a+1)*1000 + (s+1)*500 +500;
                                var timeoutint=myCounter*500;
                                debugLog('ilaç data: tarih:'+data['Tarih']+" saat:"+saat +" timeout:"+timeoutint);
                                
                                var params=new Array();
                                params.push(sTakvimStart);params.push(sTakvimEnd);params.push(myNote);params.push(ilac_adi);
                                function trap(obj) {
                                    function exec() {
                                        cal_event(obj[0],obj[1],obj[2],obj[3]);
                                        var container = $$('.takvim-progressbar-load-hide p:first-child');
                                        myApp.showProgressbar(container, 0);
                                        myProgress=myProgress+(100/myCounter);
                                        debugLog("********************** ilaç data: in Timeout myCounter:"+myCounter+";myProgress:"+myProgress);
                                        if (myProgress<99) {
                                            myApp.setProgressbar(container, myProgress);
                                        }
                                        else {
                                            myApp.hideProgressbar(container);
                                        }
                                        
                                    }
                                    return exec;
                                }
                                setTimeout(trap(params),timeoutint);
                                
                            }
						}
						
						
						// alert(myNote);
                        
                        
					}
				// alert("here>"+data['Tarih']);
				// return false;
				} 
			} 
		}		
		// cal_event(myStart,myEnd,myNote)
	
}
function rapor_mail_gonder() {
	var formData = $('#mail_gonderme_form').serialize();
	sdata = geturlservice();
	urlService = sdata['urlService'];
	urlStr = urlService + 'mobil_tahlil_gonder.aspx';
	if (checkMail($('#mail_gonderme_form #e').val()) == false) {
		alert("Lütfen Geçerli Bir Eposta Adresi Girin!");
		return false;
	}
	$.ajax({
		url: urlStr,
		type: "GET",
		data: formData,
		format: "json",
		beforeSend: function () {
			$('.loading').show();
		},
		success: function (datastr) {
			if (datastr == '') {
				alert('Mail Gönderilemedi. Lütfen bilgilerinizi kontrol edip tekrar deneyin.');
				return false;
			}
			var datas = $.parseJSON(datastr);
			alert(datas['liste']['Bildirim']);
			if (datas['liste']['Sonuc'] == 1) {
				$('#mail_gonderme_form #e').val('');
				$('#mail_gonderme_form #h').val('');
				$('#mail_gonderme_form #tip').val('');
				$('#mail_form').modal('hide');
			}
			$('.loading').hide();
			return false;
		},
		cache: false,
		contentType: false,
		processData: false

	});
	return false;
}

function doktor_ajanda_suz_ac() {
	$('#myModalAjandaSuzBtn').click();
	return false;
}
 
function kilo_datasi_getir(limit) {
	sdata = geturlservice();
	urlService = sdata['urlService'];
	var url = urlService + 'mobil_kilo_sayac.aspx?h=' + $('#hasta_id').val() + '&liste=' + limit;
	html_str = '';
	getRequest(url, function (data) {
		var dataa = JSON.parse(data.responseText);
		if (dataa['liste']['Sonuc'] == 0) {
			html_str = '<div class="row" style="border:none;"><div class="col-100"><div class="alert alert-danger"><b>Uyarı:</b>' + dataa['liste']['Bildirim'] + '</div></div></div>';
			$('#kilo_bilgisi').html(html_str);
			$('#son_kilo_bes_btn').hide();
			$('#tum_kilo_btn').hide();
			return false;
		} else {
			for (a = 0; a < dataa['liste']['kilo'].length; a++) {
				data = dataa['liste']['kilo'][a];
				if (a == 0) {
					tmpkilo = data['Kilo'];
					tmpkilo = tmpkilo.replace(',', '.');
					$('#kilo_sayaci_count').val(parseFloat(tmpkilo));
				}
				html_str += '<div class="row">';
				html_str += '	<div class="col-100">';
				html_str += '		<div class="pull-left">' + timeConverter(data['Tarih']);

				html_str += '		</div>';
				html_str += '		<div class="pull-right">' + data['Kilo'] + ' Kg';

				html_str += '		</div>';
				html_str += '	</div>';
				html_str += '</div>';
			}
			$('#kilo_bilgisi').html(html_str);
		}
	});
}

function tansiyon_datasi_getir(limit) {
	sdata = geturlservice();
	urlService = sdata['urlService'];
	var url = urlService + 'mobil_tansiyon_sayac.aspx?h=' + $('#hasta_id').val() + '&liste=' + limit;
	html_str = '';
	getRequest(url, function (data) {
		var dataa = JSON.parse(data.responseText);
		if (dataa['liste']['Sonuc'] == 0) {
			html_str = '<div class="row" style="border:none;"><div class="col-100"><div class="alert alert-danger"><b>Uyarı:</b>' + dataa['liste']['Bildirim'] + '</div></div></div>';
			$('#tansiyon_bilgisi').html(html_str);
			$('#son_tansiyon_bes_btn').hide();
			$('#tum_tansiyon_btn').hide();
			return false;
		} else {
			for (a = 0; a < dataa['liste']['tansiyon'].length; a++) {
				data = dataa['liste']['tansiyon'][a];
				if (a == 0) {
					tmpbtansiyon = data['BuyukTansiyon'];
					tmpbtansiyon = tmpbtansiyon.replace(',', '.');
					$('#tb').val(parseInt(tmpbtansiyon));
					tmpktansiyon = data['KucukTansiyon'];
					tmpktansiyon = tmpktansiyon.replace(',', '.');
					$('#tk').val(parseInt(tmpktansiyon));
				}
				html_str += '<div class="row">';
				html_str += '	<div class="col-100">';
				html_str += '		<div class="pull-left">' + timeConverter(data['Tarih']);

				html_str += '		</div>';
				html_str += '		<div class="pull-right">' + parseInt(data['BuyukTansiyon']) + ',' + parseInt(data['KucukTansiyon']);

				html_str += '		</div>';
				html_str += '	</div>';
				html_str += '</div>';
			}
			$('#tansiyon_bilgisi').html(html_str);
		}
	});
}

function getBebekMenu() {
	// var dataa = JSON.parse(hasta_bilgileri_data);
	// var data = JSON.parse(data.responseText);
	console.log('getBebekMenu ************* called.....');
	if (hasta_bebek_data.length > 0) {
		console.log('getBebekMenu ************* length > 0.....');

		htmlstr = '<table id="hasta_detay_menu" class="table">';
		htmlstr += '<tr style="border-bottom:solid 3px #fff;">';
		htmlstr += '	<td style="padding:10px;"><h3 style="color:#fff;"><img width="36" height="36" src="img/bayb-s.png" alt="" title=""/> BEBEK BİLGİLERİNİZ</h3>	';
		htmlstr += '	</td>';
		htmlstr += '</tr>';
		var gdata = JSON.parse(gebelikdata);

		for (a = 0; a < hasta_bebek_data.length; a++) {
			bdata = hasta_bebek_data[a]
			htmlstr += '<tr>';
			htmlstr += '	<td style="padding:10px;">';
			htmlstr += '		<table class="tahlil_degerleri" style="margin-bottom:0px;">';
			htmlstr += '			<tr>';
			htmlstr += '				<td style="font-weight:bold;">Cinsiyet :</td>';
			htmlstr += '				<td>' + bdata['Cinsiyet'] + '</td>';
			htmlstr += '			</tr>';
			htmlstr += '			<tr>';
			htmlstr += '				<td style="font-weight:bold;">Tahmini Doğum Tarihi :</td>';
			htmlstr += '				<td>' + timeConverter(bdata['TahminiDogumTarihi']) + '</td>';
			htmlstr += '			</tr>';
			htmlstr += '			<tr>';
			htmlstr += '				<td style="font-weight:bold;">Tahmini Boy / Kilo:</td>';
			// tahmini_boy=bdata['TahminiBoy']/1000;
			// tahmini_kilo=bdata['TahminiKilo']/1000;
			tahmini_boy = bdata['TahminiBoy'];
			tahmini_kilo = bdata['TahminiKilo'];
			htmlstr += '				<td>' + tahmini_boy + ' gr / ' + tahmini_kilo + ' mm</td>';
			htmlstr += '			</tr>';
			htmlstr += '			<tr>';
			htmlstr += '				<td style="font-weight:bold;">Burc:</td>';
			htmlstr += '				<td>' + bdata['Burc'] + '</td>';
			htmlstr += '			</tr>';
			if (gdata['liste']['gebe_izleme'].length > 0) {
				htmlstr += '			<tr>';
				htmlstr += '				<td style="font-weight:bold;">Durumu:</td>';
				htmlstr += '				<td><a onclick="bebek_gelisimi_popup(\'' + gdata['liste']['gebe_izleme'][0]['GebelikSonuc'] + '\');" data-target="#bebek_gelisimi_goster" data-toggle="modal">' + gdata['liste']['gebe_izleme'][0]['GebelikSonuc'] + '</a><div style="clear:both;"></div><button type="button" onclick="bebek_gelisimi_popup(\'' + gdata['liste']['gebe_izleme'][0]['GebelikSonuc'] + '\');" data-target="#bebek_gelisimi_goster" data-toggle="modal" class="btn btn-warning btn-sm">GELİŞİMİ</button></td>';
				htmlstr += '			</tr>';

			}

			htmlstr += '		</table>';
			htmlstr += '	</td>';
			htmlstr += '</tr>';
		}
		htmlstr += '</table>';
	} else {
		console.log('getBebekMenu ************* length = 0.....');

		htmlstr = '<table id="hasta_detay_menu" class="table">';
		htmlstr += '<tr style="border-bottom:solid 3px #fff;">';
		htmlstr += '	<td style="padding:10px;"><h3 style="color:#fff;"><img width="36" height="36" src="img/bayb-s.png" alt="" title=""/> BEBEK BİLGİLERİNİZ BULUNAMADI</h3>	';
		htmlstr += '	</td>';
		htmlstr += '</tr>';
		htmlstr += '</table>';

	}
	$('#hasta_detay_bebek_menu_div').html(htmlstr);
}

function bebek_gelisimi_popup(hafta_bilgisi) {
	$('#bebek_gelisimi_goster .modal-title').html(hafta_bilgisi);
	hafta_bilgisi = hafta_bilgisi.split(' ');
	servis_url = 'http://www.gebex.net/';
	url = servis_url + 'bebek/' + hafta_bilgisi[1] + '.html';
	$('#bebek_gelisimi_goster iframe').attr('src', url);
}

function kadin_gelisimi_popup(hafta_bilgisi) {
	$('#kadin_gelisimi_goster .modal-title').html(hafta_bilgisi);
	hafta_bilgisi = hafta_bilgisi.split(' ');
	servis_url = 'http://www.gebex.net/';
	url = servis_url + 'kadin/' + hafta_bilgisi[0] + '.html';
	$('#kadin_gelisimi_goster iframe').attr('src', url);
}
$('#muayene_tipi').on('change', function () {
	muayene_tiplerine_gore_ayarla(this.value);
});

function muayene_tiplerine_gore_ayarla(pvalue) {
	$('#muayene_tipleri table').hide();
	$('#randevu_ver_form input:checkbox').attr('checked', false);
	if (pvalue == 'muayene') {
		$('#muayenetbl').show();
	} else if (pvalue == 'kanverme') {
		$('#kanvermetbl').show();
	} else if (pvalue == 'spermiogram') {
		$('#spermiogramtbl').show();
	} else if (pvalue == 'iui') {
		$('#iuitbl').show();
	} else if (pvalue == 'transfer') {
		$('#transfertbl').show();
	} else if (pvalue == 'opu') {
		//Burada Personel Listesini Çağıralım
		sdata = geturlservice();
		urlService = sdata['urlService'];
		url = urlService + 'mobil_personel_liste.aspx';
		htmlstr = '';
		gebeizleme_html_str = '';
		getRequest(url, function (hastadata) {
			var data = JSON.parse(hastadata.responseText);
			personel_listesidata = hastadata.responseText;
			if (data['liste']['personeller'].length == 0) {
				alert("Personel Kaydı Bulunamadı!"); //Bura girmesi imkansız
				return false;
			} else {
				gelendata = data['liste']['personeller'];
				htmlstr = '';
				for (a = 0; a < gelendata.length; a++) {
					htmlstr += '<option value="' + gelendata[a]['AdSoyad'] + '">' + gelendata[a]['AdSoyad'] + '</option>';
				}
				$('#tese_doktor').html('<option value="">Doktor Seçiniz</option>' + htmlstr);
				$('#opu_doktor_seyi').show();
				$('#oputbl').show();
			}
		});


	} else if (pvalue == 'cerrahi') {
		$('#cerrahitbl').show();
	}
}

function getdoktorSaatDoldur() {
	sdata = geturlservice();
	urlService = sdata['urlService'];
	url = urlService + 'mobil_randevu_saatliste.aspx?p=' + localStorage.getItem("personelno") + '&t=' + $('#dr_randevu_tarihi').val();
	getRequest(url, function (data) {
		var data = JSON.parse(data.responseText);
		if (data['liste']['saatler'].length == 0) {

		} else {
			gelendata = data['liste']['saatler'];
			htmlstr = '';
			for (a = 0; a < gelendata.length; a++) {
				if (gelendata[a] != undefined) {
					htmlstr += '<option value="' + gelendata[a] + '">' + gelendata[a] + '</option>';
				}
			}
		}
		$('#dr_randevu_uygun_saatler').html(htmlstr)
	});
}


function randevu_formu(hasta_adi, hasta_id) {
	$('#dr_randevu_hasta_adi').html(hasta_adi);
	$('#dr_randevu_hasta_id').val(hasta_id);
	// $('#dr_randevu_tarihi').datetimepicker({
	// useCurrent: true, 
	// onSelect: function(date){
	// alert("heheh");
	// }, 
	// format: 'DD.MM.YYYY',
	// autoclose: true
	// });
	if ($('#muayene_tipi').val() != '') {
		muayene_tiplerine_gore_ayarla($('#muayene_tipi').val());
	}
	if ($('#dr_randevu_tarihi').val() != '') {
		getdoktorSaatDoldur();
	} else {
		$('#dr_randevu_uygun_saatler').html('<option>Tarih Seçin</option>')
	}

	div_cagir('#hasta_randevu_ver');
}

function dr_randevu_ver() {
	p = localStorage.getItem("personelno");
	h = $('#hasta_id').val(); //Muhakkak dolu 
	t = $('#dr_randevu_tarihi').val();
	s1 = $('#dr_randevu_uygun_saatler').val();
	s2tmp = s1;
	s2tmp = s2tmp.split(':');
	s2dak = parseInt(s2tmp[1]);
	s2tmp = parseInt(s2tmp[0]) + 1;
	s2tmpm = s2tmp % 24;
	if (s2tmpm == 1) {
		s2 = '0' + s2tmpm + ':' + s2dak;
	} else {
		if (s2dak == 0) {
			s2dak = '00';
		}
		if (s2tmp < 10) {
			s2 = '0' + s2tmp + ':' + s2dak; //18:45 
		} else {
			s2 = s2tmp + ':' + s2dak; //18:45 
		}
	}

	rt = $('#muayene_tipi').val();
	rs = '';
	rn = '';
	if ($('#dr_randevu_notu').val() != '') {
		rn = $('#dr_randevu_notu').val();
	}
	postdata = 'p=' + p + '&h=' + h + '&s=' + s + '&rt=' + rt + '&rn=' + rn + '&t=' + t + '&s1=' + s1 + '&s2=' + s2;
	if ($('#muayene_tipi_ilk').prop('checked') == true) {
		rs += 'İLK--';
	}
	if ($('#muayene_tipi_tekrar_gelme').prop('checked') == true) {
		rs += 'IVF--';
	}
	if ($('#muayene_tipi_takip').prop('checked') == true) {
		rs += 'TAKİP--';
	}
	if ($('#muayene_tipi_gebe').prop('checked') == true) {
		rs += 'GEBE--';
	}
	if ($('#muayene_tipi_jnkl').prop('checked') == true) {
		rs += 'JNKL--';
	}
	if ($('#muayene_tipi_diger').prop('checked') == true) {
		rs += 'DİĞER--';
	}
	if ($('#spermiog_tipi_iui').prop('checked') == true) {
		rs += 'İUİ--';
	}
	if ($('#spermiog_tipi_freeze').prop('checked') == true) {
		rs += 'FREEZE--';
	}
	if ($('#spermiog_tipi_opu').prop('checked') == true) {
		rs += 'OPU--';
	}
	if ($('#transfer_tipi_IUI').prop('checked') == true) {
		rs += 'IUI--';
	}
	if ($('#transfer_tipi_ett').prop('checked') == true) {
		rs += 'ET?--';
	}
	if ($('#transfer_tipi_det').prop('checked') == true) {
		rs += 'DET--';
	}
	if ($('#transfer_tipi_dett').prop('checked') == true) {
		rs += 'DET?--';
	}
	if ($('#transfer_tipi_gaa').prop('checked') == true) {
		rs += 'GAA--';
	}
	if ($('#cerrahi_tipi_lcopy').prop('checked') == true) {
		rs += 'LCOPY--';
	}
	if ($('#cerrahi_tipi_konilazasyon').prop('checked') == true) {
		rs += 'KONİLAZASYON--';
	}
	if ($('#cerrahi_tipi_hcopy').prop('checked') == true) {
		rs += 'HCOPY--';
	}
	if ($('#cerrahi_tipi_tese').prop('checked') == true) {
		rs += 'TESE--';
	}
	if ($('#cerrahi_tipi_pc').prop('checked') == true) {
		rs += 'PC--';
	}
	if ($('#cerrahi_tipi_dett').prop('checked') == true) {
		rs += 'DET?--';
	}
	if ($('#cerrahi_tipi_serklaj').prop('checked') == true) {
		rs += 'SERKLAJ--';
	}
	if ($('#cerrahi_tipi_amnysntz').prop('checked') == true) {
		rs += 'AMNYSNTZ--';
	}
	if ($('#cerrahi_tipi_kist_aspr').prop('checked') == true) {
		rs += 'KİST ASPR.--';
	}
	if ($('#cerrahi_tipi_prsntz').prop('checked') == true) {
		rs += 'PRSNTZ--';
	}
	if ($('#cerrahi_tipi_gaa_muayene').prop('checked') == true) {
		rs += 'GAA MUAYENE--';
	}
	if ($('#cerrahi_tipi_dc').prop('checked') == true) {
		rs += 'DC90--';
	}
	if ($('#opu_tipi_imsi').prop('checked') == true) {
		rs += 'IMSI--';
	}
	if ($('#opu_tipi_pgd').prop('checked') == true) {
		rs += 'PGD--';
	}
	if (rs != '') {
		postdata += '&rs=' + rs;
	}
	if ($('#follikul_opu').val() != '') {
		fo = $('#tese_doktor').val();
		postdata += '&fo=' + fo;
	}
	if ($('#tese_doktor').val() != '') {
		td = $('#tese_doktor').val();
		postdata += '&td=' + td;
	}
	sdata = geturlservice();
	urlService = sdata['urlService'];
	urlStr = urlService + 'mobil_randevu_kaydet.aspx';
	console.log('url for randevu kaydet:' + urlStr);
	$.ajax({
		url: urlStr,
		type: "GET",
		data: postdata,
		format: "json",
		beforeSend: function () {
			$('.loading').show();
		},
		success: function (datastr) {
			console.log(datastr);
			if (datastr == '') {
				alert('Randevu kaydedilemedi. Lütfen bilgilerinizi kontrol edip tekrar deneyin.');
				return false;
			}
			var datas = $.parseJSON(datastr);
			alert(datas['liste']['Bildirim']);
			if (datas['liste']['Sonuc'] == 1) {
				muayene_tiplerine_gore_ayarla('muayene');
				$('#muayene_tipleri table input').val('');
				$('#dr_randevu_notu').val('');
				doktor_hasta_detayini_goster('', '', '', h);
			}
			$('.loading').hide();
			return false;
		},
		error: function (data) {

			console.log('There was an error loading the data:' + data);
			/* navigator.notification.confirm(
			                             'Something went wrong. Would you like to retry?',
			                             yourCallback,
			                             'Error',
			                             'No,Yes'
			                             );*/
		},
		cache: false,
		contentType: false,
		processData: false

	});
	return false;
}
var oldmuayene_tipi = '';
function calendar_istatistik(t1){
	sdata = geturlservice();
	urlService = sdata['urlService'];
	console.log('t1>'+t1);
	if(t1==1){
		cdate=getdate(1);
		pcdate=getdate(1);
		cdate=cdate.replace('-','.');
	}else{
		cdate=t1;
		pcdate=t1;
		cdate=cdate.replace('-','.');
	}
	// var url = urlService + 'mobil_randevu_sayilar.aspx?p=' + localStorage.getItem("personelno") +'&t1='+cdate;
	var url = urlService + 'mobil_randevu_sayilar_detayli.aspx?p=' + localStorage.getItem("personelno") +'&t1='+cdate;
	getRequest(url, function(data){
		var data = JSON.parse(data.responseText);
		kontrol=1; 
		// htmlstr='<table><tr>';
		htmlstr='';
		toplam=0;
		for(s=0; s<data['liste']['randevu_sayilar'].length; s++){
			sdata=data['liste']['randevu_sayilar'][s];
			txt=sdata['Ad'];
			// txt='';
			/*if(sdata['Tip']=='muayene'){//Serviste yok
				txt='Muayene';
			}else if(sdata['Tip']=='muayeneilk'){
				txt='İlk Muayene';
			}else if(sdata['Tip']=='muayenegebe'){
				txt='Gebe Muayene';
			}else if(sdata['Tip']=='muayenediger'){
				txt='Muayene - Diğer';
			}else if(sdata['Tip']=='muayenetakip'){
				txt='Takip Muayene';
			}else if(sdata['Tip']=='muayenejnkl'){
				txt='Jinekoloji Muayene';
			}else if(sdata['Tip']=='opu'){
				txt='Opu';
			}else if(sdata['Tip']=='transfer'){//Yok
				txt='Transfer';
			}else if(sdata['Tip']=='iui'){
				txt='iui';
			}else if(sdata['Tip']=='kanverme'){
				txt='Kanverme';
			}else if(sdata['Tip']=='spermiogram'){
				txt='Spermiogram';
			}else if(sdata['Tip']=='cerrahi'){
				txt='Cerrahi';
			}else if(sdata['Tip']=='saatkapama'){
				txt='Saat Kapama';
			} 
			*/
			if(sdata['Sayi']>0){ 
				htmlstr+='<a onclick="calendar_getir(\''+sdata['Tip']+'\',\''+pcdate+'\')" class="badge bg-green" style="background-color:'+sdata['Renk']+'">'+txt+' ('+sdata['Sayi']+')</a>';
					kontrol=0; 
			} 
			toplam=toplam+parseInt(sdata['Sayi']);
			// if(sdata['SayiMuayeneIlk']>0){ 
				// htmlstr+='<span class="badge bg-green">İlk Muayene ('+sdata['SayiMuayeneIlk']+')</span>';
					// kontrol=0; 
			// } 
			// if(sdata['SayiMuayeneGebe']>0){ 
					// kontrol=0; 
					// htmlstr+='<span class="badge bg-green">Gebe Muayene ('+sdata['SayiMuayeneGebe']+')</span>';
			// }
			// if(sdata['SayiMuayeneTakip']>0){ 
				// htmlstr+='<span class="badge bg-green">Takip Muayene ('+sdata['SayiMuayeneTakip']+')</span>';
					// kontrol=0; 
			// }
			// if(sdata['SayiMuayeneJnkl']>0){ 
				// htmlstr+='<span class="badge bg-green">Jinekoloji Muayene ('+sdata['SayiMuayeneJnkl']+')</span>';
					// kontrol=0; 
			// }
			// if(sdata['SayiMuayeneHsg']>0){ 
				// htmlstr+='<span class="badge bg-green">HSG ('+sdata['SayiMuayeneHsg']+')</span>';
					// kontrol=0; 
			// }
			// if(sdata['SayiMuayeneDiger']>0){ 
				// htmlstr+='<span class="badge bg-green">Diğer ('+sdata['SayiMuayeneDiger']+')</span>';
					// kontrol=0; 
			// } 
			// if(sdata['SayiCerrahi']>0){ 
				// htmlstr+='<span class="badge bg-green">Cerrahi ('+sdata['SayiCerrahi']+')</span>';
					// kontrol=0; 
			// }
			// if(sdata['SayiOpu']>0){ 
				// htmlstr+='<span class="badge bg-green">Opu ('+sdata['SayiOpu']+')</span>';
					// kontrol=0; 
			// } 
			// if(sdata['SayiEt']>0){ 
				// htmlstr+='<span class="badge bg-green">Et ('+sdata['SayiEt']+')</span>';
					// kontrol=0; 
			// }
			// if(sdata['SayiDet']>0){ 
				// htmlstr+='<span class="badge bg-green">Det ('+sdata['SayiDet']+')</span>';
					// kontrol=0; 
			// }
			// if(sdata['SayiIui']>0){ 
				// htmlstr+='<span class="badge bg-green">İui ('+sdata['SayiIui']+')</span>';
					// kontrol=0; 
			// }
			// if(sdata['SayiKanVerme']>0){ 
				// htmlstr+='<span class="badge bg-green">Kan Verme  ('+sdata['SayiKanVerme']+')</span>';
					// kontrol=0; 
			// }
			// if(sdata['SayiSpermiogram']>0){ 
				// htmlstr+='<span class="badge bg-green">Spermiogram  ('+sdata['SayiSpermiogram']+')</span>';
					// kontrol=0; 
			// }
		} 
		if(kontrol==1){
			$('#ajanda_istatistik').hide();
			htmlstr='';
		}else{
		htmlstr+='<a id="tumubtn" rel="'+pcdate+'" onclick="calendar_getir(\'tumu\',\''+pcdate+'\')" class="badge bg-red">Tümü ('+toplam+')</a>'; 
			$$('#ajanda_istatistik').show();
			$$('#ajanda_istatistik').html(htmlstr);
			$$('#calendar').attr('style','margin-top:20px;');
		}
	});	
}
var urlServicex='';
function calendar_getir(muayene_tip,sdate) {
	ekprmt = '';
	if (muayene_tip != undefined && muayene_tip != 'tumu') {
		ekprmt = '&rt=' + muayene_tip;
		$('#myModalAjandaSuzmeSecenekleri .radio input').attr('checked', false);
		$('#myModalAjandaSuzmeSecenekleri').modal('hide');
		div_cagir('#doktor_randevular');
	}
	
	if (muayene_tip != undefined && oldmuayene_tipi != muayene_tip) {
		div_cagir('#doktor_randevular');
		$('#calendar').html(''); 
		sdata = geturlservice();
		urlService = sdata['urlService'];
		ekprmt = '&rt=' + muayene_tip;
		t1='';
		if(sdate!=undefined){
			t1='&startdate='+sdate;
		}
		urlServicex = urlService + 'mobil_randevu_liste.aspx?p=' + localStorage.getItem("personelno") + ekprmt;  
		defaultdate=sdate.split('.'); 
		defaultdate=defaultdate[2]+'-'+defaultdate[1]+'-'+defaultdate[0]; 
		$('#calendar').fullCalendar( 'destroy' );
		$('#calendar').fullCalendar('removeEvents');
		$('#calendar').fullCalendar('rerenderEvents');
		$('#calendar').fullCalendar({
			lang: 'tr',
			contentHeight: $(window).height() - 100,
			aspectRatio: 10,
			// defaultView: 'agendaWeek',
			defaultView: 'agendaDay',
			option: {
				firstHour: 06,
			},
			header: {
				left: 'prev,next today,prnt',
				center: 'title',
				// right: 'agentaMonth, agendaWeek,agendaDay'
				right: 'agendaDay'
			},
			defaultDate:defaultdate,
			axisFormat: 'H:mm',
			weekends: true, // hafta sonlari gizli olmasin
			editable: false,
			eventLimit: true, // allow "more" link when too many events
			dayClick: function () {},
			selectHelper: true,
			select: function (start, end, allDay) {
				
			},
			eventClick: function (event) {
				calendaritemclick(event);
				return false;
			},
			// events: function(start, end, timezone, callback) {
				// alert(start+'>>'+end);
			events: {
				url: urlServicex,
				error: function () {
					$('#script-warning').show();
				}


			},
			// },
			loading: function (bool) {
				$('#loading').toggle(bool);
			}
		}); 
		oldmuayene_tipi = muayene_tip;
	}else{
		sdata = geturlservice();
		urlService = sdata['urlService'];
		urlServicex = urlService + 'mobil_randevu_liste.aspx?p=' + localStorage.getItem("personelno") + ekprmt; 
		$('#calendar').fullCalendar({
			lang: 'tr',
			contentHeight: $(window).height() - 100,
			aspectRatio: 10,
			// defaultView: 'agendaWeek',
			defaultView: 'agendaDay',
			option: {
				firstHour: 06,
			},
			header: {
				left: 'prev,next today,prnt',
				center: 'title',
				// right: 'agentaMonth, agendaWeek,agendaDay'
				right: 'agendaDay'
			},
			
			axisFormat: 'H:mm',
			weekends: true, // hafta sonlari gizli olmasin
			editable: false,
			eventLimit: true, // allow "more" link when too many events
			dayClick: function () {},
			selectHelper: true,
			select: function (start, end, allDay) {},
			eventClick: function (event) {
				calendaritemclick(event);
				return false;
			},
			events: {
				url: urlServicex,
				error: function () {
					$('#script-warning').show();
				}


			},
			loading: function (bool) {
				$('#loading').toggle(bool);
			}
		});
		
	}
}

function calendaritemclick(event) {
	mpopuphtml = '';
	mpopuphtml += '<table>';
	mpopuphtml += '	<tr>';
	mpopuphtml += '		<td style="font-weight:600;">Randevu Tarihi:</td>';
	mpopuphtml += '		<td>' + event.Tarih + ' ' + event.Saat+' - '+event.BitisSaati+'</td>';
	mpopuphtml += '	</tr>';
	mpopuphtml += '	<tr>';
	mpopuphtml += '		<td colspan="2"> </td>';
	mpopuphtml += '	</tr>';
	if (event.HastaAdSoyad != '') {
		mpopuphtml += '	<tr>';
		mpopuphtml += '		<td style="font-weight:600;">Hasta Adı:</td>';
		mpopuphtml += '		<td>' + event.HastaAdSoyad + '</td>';
		mpopuphtml += '	</tr>';
		mpopuphtml += '	<tr>';
		mpopuphtml += '		<td style="font-weight:600;">Telefon No:</td>';
		mpopuphtml += '		<td>' + event.CepTelefonu + '</td>';
		mpopuphtml += '	</tr>';
		mpopuphtml += '	<tr>';
		mpopuphtml += '		<td style="font-weight:600;">Doktor Adı:</td>';
		mpopuphtml += '		<td>' + event.DoktorAdSoyad + '</td>';
		mpopuphtml += '	</tr>';
	} else {
		mpopuphtml += '	<tr>';
		mpopuphtml += '		<td style="font-weight:600;">Doktor Adı:</td>';
		mpopuphtml += '		<td>' + event.DoktorAdSoyad + '</td>';
		mpopuphtml += '	</tr>';
	}
	mpopuphtml += '	<tr>';
	mpopuphtml += '		<td style="font-weight:600;">Randevu Tipi:</td>';
	mpopuphtml += '		<td>' + event.RandevuTipi + '</td>';
	mpopuphtml += '	</tr>';
	mpopuphtml += '	<tr>';
	mpopuphtml += '		<td style="font-weight:600;">Randevu Öneri Notu:</td>';
	mpopuphtml += '		<td>' + event.RandevuOneriNotu + '</td>';
	mpopuphtml += '	</tr>';
	if (event.RandevuSecenekleri != '') {
		mpopuphtml += '	<tr>';
		mpopuphtml += '		<td style="font-weight:600;">Randevu Seçenekleri:</td>';
		mpopuphtml += '		<td>' + event.RandevuSecenekleri + '</td>';
		mpopuphtml += '	</tr>';
	}

	if (event.RandevuIptalNedeni != '' && event.RandevuIptalNedeni != undefined) {
		mpopuphtml += '	<tr>';
		mpopuphtml += '		<td style="font-weight:600;">İptal Nedeni:</td>';
		mpopuphtml += '		<td>' + event.RandevuIptalNedeni + '</td>';
		mpopuphtml += '	</tr>';
	}

	mpopuphtml += '</table><button data-target="#myModalAjanda" data-toggle="modal" class="btn btn-info btn-lg" type="button" id="modalboxranid' + event.id + '" style="display:none;"></button>';
	$('#myModalAjanda #randevu_detayi').html(mpopuphtml);
	ceptel = event.CepTelefonu;
	cepteltmp = ceptel.split(' ');
	sabitnotmp = cepteltmp[0];
	sabitno = sabitnotmp.trim();
	ceptel = ceptel.replace(sabitno, '');
	ceptel = ceptel.trim();
	detay_function = "doktor_hasta_detayini_goster(ceptel,sabitno, '#doktor_randevular', '');"
	$('#myModalAjanda #randevu_hasta_detayi_btn').attr('onclick', detay_function);
	$('#myModalAjanda #randevu_tel_ara_btn').attr('href', 'tel:' + event.CepTelefonu);
	$('#myModalAjanda #modalboxranid' + event.id).click();
	return false;
}


/* doktorlar için bitiş*/
/*Çok Muhterem functionlar her yerde lazım olacaktır. */
function IsNumeric(strString) {
	var strValidChars = "0123456789.-";
	var strChar;
	var blnResult = true;
	if(strString==undefined) return false;
	if (strString.length == 0) return false;
	for (i = 0; i < strString.length && blnResult == true; i++) {
		strChar = strString.charAt(i);
		if (strValidChars.indexOf(strChar) == -1) {
			blnResult = false;
		}
	}
	return blnResult;
}

function getFormattedDate(date, seperator) {
	var year = date.getFullYear();
	var month = (1 + date.getMonth()).toString();
	month = month.length > 1 ? month : '0' + month;
	var day = date.getDate().toString();
	day = day.length > 1 ? day : '0' + day;
	return day + seperator + month + seperator + year;
}
String.prototype.soldanal = function (n) {
	if (n > this.length)
		return this;
	return this.substr(0, n);
}
String.prototype.sagdanal = function (n) {
	if (n > this.length)
		return this;

	return this.substr(this.length - n, n);
}

function loadGallery(setIDs, setClickAttr) {
	var current_image, selector
	var counter = 0;
	$('#show-next-image, #show-previous-image').click(function () {
		if ($(this).attr('id') == 'show-previous-image') {
			current_image--;
		} else {
			current_image++;
		}
		selector = $('[data-image-id="' + current_image + '"]');
		updateGallery(selector);
	});

	function updateGallery(selector) {
		var $sel = selector;
		current_image = $sel.data('image-id');
		// $('#image-gallery-caption').text($sel.data('caption'));
		$('#image-gallery-title').text($sel.data('title'));

		$('#image-gallery-image').attr('src', $sel.data('image'));
		//disableButtons(counter, $sel.data('image-id'));
	}

	if (setIDs == true) {

		$('[data-image-id]').each(function () {
			$(this).attr('data-image-id', counter);
		});
	}
	$(setClickAttr).on('click', function () {
		updateGallery($(this));
	});
}

function loadGalleryIlac(setIDs, setClickAttr, disdiv) {
	var current_image = 0,
		selector
	var counter = 0;
	$('#show-next-image, #show-previous-image').click(function () {
		if ($(this).attr('id') == 'show-previous-image') {
			current_image--;
		} else {
			current_image++;
		}
		selector = $(disdiv + ' [data-image-id="' + current_image + '"]');
		updateGalleryIlac(selector);
	});

	function updateGalleryIlac(selector) {
		var $sel = selector;
		current_image = $sel.data('image-id');
		// $('#image-gallery-caption').text($sel.data('caption'));
		$('#image-gallery-title').text($sel.data('title'));

		$('#image-gallery-image').attr('src', $sel.data('image'));
		//disableButtons(counter, $sel.data('image-id'));
	}

	if (setIDs == true) {

		$(disdiv + ' [data-image-id]').each(function () {
			$(this).attr('data-image-id', counter);
		});
	}
	// alert(disdiv+' '+setClickAttr);
	$(disdiv + ' ' + setClickAttr).on('click', function () {

		updateGalleryIlac($(this));
	});
}

function doktor_saat_kapama_post() {
	// ekparam='';
	formData = $('#doktor_saat_kapama_form').serialize() + '&p=' + localStorage.getItem("personelno");
	sdata = geturlservice();
	urlService = sdata['urlService'];
	var url = urlService + 'mobil_saatkapama_kaydet.aspx';
	$.ajax({
		url: url,
		type: "GET",
		data: formData,
		format: "json",
		beforeSend: function () {
			$('.loading').show();
		},
		success: function (datastr) {
			if (datastr == '') {
				alert('Mesajınız kaydedilemedi. Lütfen bilgilerinizi kontrol edip tekrar deneyin.');
				$('#mesaj_konusu').focus();
				return false;
			}

			var datas = $.parseJSON(datastr);
			alert(datas['liste']['Bildirim']);
			if (datas['liste']['Sonuc'] == 1) {
				$('#dr_saat_kapama_notu').val('');
				div_cagir('#doktor_randevular');
				calendar_getir();
			}
			$('.loading').hide();
			return false;
		},
		cache: false,
		contentType: false,
		processData: false

	});
}

function hasta_kaydet_post() {
	if ($('#hasta_adi').val() == '') {
		alert("Hasta Adını Giriniz!")
		$('#hasta_adi').focus();
		return false;
	}
	if ($('#hasta_soyadi').val() == '') {
		alert("Hasta Soyadını Giriniz!")
		$('#hasta_soyadi').focus();
		return false;
	}

	if ($("#hasta_cinsiyeti:checked").val() == '') {
		alert("Lütfen cinsiyet seçiniz!");
		// $('#hasta_cinsiyeti').focus();
		return false;
	}
	if ($('#hasta_ceptel').val().length != 10) {
		alert("Lütfen 10 Haneli Telefon Numaranızı Girin!");
		$('#hasta_ceptel').focus();
		return false;
	}
	formData = $('#hasta_kayit_form').serialize() + '&p=' + localStorage.getItem("personelno");
	sdata = geturlservice();
	urlService = sdata['urlService'];
	var url = urlService + 'mobil_hasta_kaydet.aspx';
	// console.log(formData);
	$.ajax({
		url: url,
		type: "GET",
		data: formData,
		format: "json",
		beforeSend: function () {
			$('.loading').show();
		},
		success: function (datastr) {
			if (datastr == '') {
				alert('Hasta kaydedilemedi. Lütfen bilgilerinizi kontrol edip tekrar deneyin.');
				$('#hasta_adi').focus();
				$('.loading').hide();
				return false;
			}
			var datas = $.parseJSON(datastr);
			alert(datas['liste']['Bildirim']);
			if (datas['liste']['Sonuc'] == 1) {
				$('#hasta_adi').val('');
				$('#hasta_ceptel').val('');
				$('#hasta_soyadi').val('');
				$('#hasta_cinsiyeti').val('');
				$('#hasta_kayit_notlar').val('');
				$('#hasta_kayit_notlar').text('');
				doktor_hasta_detayini_goster('', '', '', datas['liste']['HastaNo']);
				div_cagir('#hasta_bilgisi_detay');
			}
			$('.loading').hide();
			return false;
		},
		cache: false,
		contentType: false,
		processData: false

	});
}
function yeni_sekmede_ac(img_url){
	window.open(''+img_url+'','_blank','location=no,enableViewportScale=true');
}

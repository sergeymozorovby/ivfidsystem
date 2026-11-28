$('#doktor_button_giris').bind('click', function(){  
	div_cagir('#doktor_login_panel'); 
}); 
$('#doktor_button_kayit').bind('click', function(){  
	doktor_login_post();
}); 
$('#dr_tel_no_ara').bind('click', function(){  
	// doktor_tel_hasta_ara();
}); 
$('#dr_ad_soyad_gore_ara').bind('click', function(){  
	dr_ad_soyad_gore_ara();
}); 
$('#doktor_ayarlar img').bind('click', function(){  
	div_cagir('#doktor_login_panel'); 
});
function doktor_login_post(){
	// $('#doktor_button_kayit').prop("disabled", true);
	if($('#dr_user_servis').val()=='' || $('#dr_user_name').val()=='' || $('#dr_user_pass').val()==''){
		alert("Lüften bilgileriniz kontrol ediniz!");
		$('#dr_user_name').focus();
		$('#doktor_button_kayit').prop("disabled", false);
		return false; 
	}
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
			localStorage.setItem("dr_user_servis",$('#dr_user_servis').val());   			
			localStorage.setItem("doktor_pass",$('#dr_user_pass').val());   
			localStorage.setItem("doktor_ad",data['liste']['Ad']);    
			localStorage.setItem("doktor_soyad",data['liste']['Soyad']);    
			localStorage.setItem("personelno",data['liste']['PersonelNo']);  
			$('#dr_user_servis').val(localStorage.getItem("dr_user_servis"));
			$('#dr_user_pass').val(localStorage.getItem("doktor_pass"));
			$('#dr_user_name').val(localStorage.getItem("doktor_ad"));   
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
				$('#dr_user_gelen_arama_kayit_kontrol').attr('checked', true);
			}else{
				localStorage.setItem("dr_user_gelen_arama_kayit_kontrol",0);  
				$('#dr_user_gelen_arama_kayit_kontrol').attr('checked', false);
			}
			if($('#dr_user_giden_arama_kayit_kontrol').is(':checked')==true){
				localStorage.setItem("dr_user_giden_arama_kayit_kontrol",1);  
				$('#dr_user_giden_arama_kayit_kontrol').attr('checked', true);
			}else{
				localStorage.setItem("dr_user_giden_arama_kayit_kontrol",0);  
				$('#dr_user_giden_arama_kayit_kontrol').attr('checked', false);
			}
			div_cagir('#hasta_arama_sayfasi');
		}
	});	
} 
function dr_ad_soyad_gore_ara(){ 
	// var dr_tel_no_ara=$('#dr_tel_no_ara').val();
	var dr_hasta_ara_isim=$('#dr_hasta_ara_isim').val();
	var dr_hasta_ara_soyisim=$('#dr_hasta_ara_soyisim').val(); 
	var url = urlService+'mobil_hastabilgileri_liste.aspx?';
	if(dr_hasta_ara_isim=='' && dr_hasta_ara_soyisim==''){
		alert('Hasta Kaydı Bulunamadı!'); 			 
		$('#dr_hasta_ara_isim').focus();
		return false;
	}
	if(dr_hasta_ara_isim!=''){
		url+='&a='+dr_hasta_ara_isim
	}
	if(dr_hasta_ara_soyisim!=''){
		url+='&s='+dr_hasta_ara_soyisim
	}
	url=url.replace('?&','?'); 
	getRequest(url, function(data){   
		if(data.responseText==''){ 
			alert('Hasta Kaydı Bulunamadı!'); 			 
			$('#dr_hasta_ara_isim').focus();
			return false; 
		}else{
			var data = JSON.parse(data.responseText);
			alert('>>'+data['liste']['hasta']);
			return false;
		}
	});
}
function div_cagir(id){
	$('.loading').hide();
	$('#login_menu').hide();
	$('#doktor_login_panel').hide();
	$('#hasta_arama_sayfasi').hide();
	$(id).show();
	
}
function doktor_bilgilerini_doldur(){ 
	$('#dr_user_name').val(localStorage.getItem("doktor_ad"));  
	$('#dr_user_pass').val(localStorage.getItem("doktor_pass"));
	$('#dr_user_servis').val(localStorage.getItem("dr_user_servis"));
	$('#dr_user_hasta_ozeti').attr('checked', true);
	$('#dr_user_gebelik_bilgisi').attr('checked', true);
	$('#dr_user_randevulari_goster').attr('checked', true);
	$('#dr_user_deneme_detay_bilgisi').attr('checked', true);
	$('#dr_user_gelen_arama_kayit_kontrol').attr('checked', true);
	$('#dr_user_giden_arama_kayit_kontrol').attr('checked', true);
	div_cagir('#hasta_arama_sayfasi');
}
function doktor_bilgilerini_doldur(){ 
	$('#dr_user_name').val(localStorage.getItem("doktor_ad"));  
	$('#dr_user_pass').val(localStorage.getItem("doktor_pass"));
	$('#dr_user_servis').val(localStorage.getItem("dr_user_servis"));
	$('#dr_user_hasta_ozeti').attr('checked', true);
	$('#dr_user_gebelik_bilgisi').attr('checked', true);
	$('#dr_user_randevulari_goster').attr('checked', true);
	$('#dr_user_deneme_detay_bilgisi').attr('checked', true);
	$('#dr_user_gelen_arama_kayit_kontrol').attr('checked', true);
	$('#dr_user_giden_arama_kayit_kontrol').attr('checked', true);
	div_cagir('#hasta_arama_sayfasi');
}
function doktor_logout(){ 
	localStorage.removeItem("doktor_ad"); 
	localStorage.removeItem("personelno");
	localStorage.removeItem("isLoggedin");
	localStorage.removeItem("doktor_pass");
	localStorage.removeItem("doktor_soyad");
	localStorage.removeItem("dr_user_servis");
	localStorage.removeItem("dr_user_hasta_ozeti");
	localStorage.removeItem("dr_user_gebelik_bilgisi");
	localStorage.removeItem("dr_user_randevulari_goster");
	localStorage.removeItem("dr_user_deneme_detay_bilgisi");
	localStorage.removeItem("dr_user_giden_arama_kayit_kontrol");
	localStorage.removeItem("dr_user_gelen_arama_kayit_kontrol"); 
	
	$('#dr_user_hasta_ozeti').attr('checked', false);
	$('#dr_user_gebelik_bilgisi').attr('checked', false);
	$('#dr_user_randevulari_goster').attr('checked', false);
	$('#dr_user_deneme_detay_bilgisi').attr('checked', false);
	$('#dr_user_gelen_arama_kayit_kontrol').attr('checked', false);
	$('#dr_user_giden_arama_kayit_kontrol').attr('checked', false);
	$('#dr_user_name').val('');
	$('#dr_user_pass').val(''); 
	$('#dr_user_servis').val('');
}
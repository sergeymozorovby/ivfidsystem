function onSuccessImage(imageData) {
    console.log("image  selected........");
    var image1 = document.getElementById('d1_image');
    var image2 = document.getElementById('d2_image');
    var image3 = document.getElementById('d3_image');
    var image4 = document.getElementById('d4_image');
    var image5 = document.getElementById('d5_image');
    var d1_kamera = document.getElementById('d1_kamera');
    var d1_sil = document.getElementById('d1_sil');
    
    
    
    if ($('#d1_image').attr('src') == "") {
        image1.src = "data:image/jpeg;base64,"+imageData;
        image1.style.display="inline";
        
        $('#d1').attr('value',imageData);
        console.log("image  data set 1........");
        d1_sil.style.visibility="visible";
        
    }
    else if ($('#d2_image').attr('src') == "") {
        image2.src = "data:image/jpeg;base64,"+imageData;
        image2.style.display="inline";
        
        $('#d2').attr('value',imageData);
        console.log("image  data set 2........");
        
    }
    else if ($('#d3_image').attr('src') == "") {
        image3.src = "data:image/jpeg;base64,"+imageData;
        image3.style.display="inline";
        
        $('#d3').attr('value',imageData);
        
        console.log("image  data set 3........");
        
    }else if ($('#d4_image').attr('src') == "") {
        image4.src = "data:image/jpeg;base64,"+imageData;
        image4.style.display="inline";
        
        $('#d4').attr('value',imageData);
        
        console.log("image  data set 4........");
        
    }else if ($('#d5_image').attr('src') == "") {
        image5.src = "data:image/jpeg;base64,"+imageData;
        image5.style.display="inline";
        
        
        $('#d5').attr('value',imageData);
        
        console.log("image  data set 5........");
        d1_kamera.style.visibility="hidden";
        
    }
    console.log("image  selected finished........");
    
}



// Reposition the popover if the orientation changes.
window.onorientationchange = function() {
    var cameraPopoverHandle = new CameraPopoverHandle();
    var cameraPopoverOptions = new CameraPopoverOptions(0, 0, 100, 100, Camera.PopoverArrowDirection.ARROW_ANY);
    cameraPopoverHandle.setPosition(cameraPopoverOptions);
}
function onFailImage(message) {
    //alert('Failed because: ' + message);
}

function setOptions(srcType) {
    var options = {
        // Some common settings are 20, 50, and 100
    quality: 80,
    destinationType: Camera.DestinationType.DATA_URL,
        // In this app, dynamically set the picture source, Camera or photo gallery
    sourceType: srcType,
    encodingType: Camera.EncodingType.JPEG,
    mediaType: Camera.MediaType.PICTURE,
        targetWidth :800,
    saveToPhotoAlbum: true,
    allowEdit: false,
    correctOrientation: true  //Corrects Android orientation quirks
    }
    return options;
}
function setOptionsGallery(srcType) {
    var options = {
        // Some common settings are 20, 50, and 100
    quality: 80,
    destinationType: Camera.DestinationType.DATA_URL,
        // In this app, dynamically set the picture source, Camera or photo gallery
    sourceType: srcType,
    encodingType: Camera.EncodingType.JPEG,
    mediaType: Camera.MediaType.PICTURE,
        targetWidth :800,
    saveToPhotoAlbum: false,
    allowEdit: false,
    correctOrientation: true  //Corrects Android orientation quirks
    }
    return options;
}

function resimsec() {
    
    var srcType = Camera.PictureSourceType.PHOTOLIBRARY;
    var options = setOptionsGallery(srcType);
    navigator.camera.getPicture(onSuccessImage, onFailImage, options);
    
    
}

function resimcek() {
    
    var srcType = Camera.PictureSourceType.CAMERA;
    var options = setOptions(srcType);
    navigator.camera.getPicture(onSuccessImage, onFailImage, options);
    
    
}

var callback = function(buttonIndex) {
    setTimeout(function() {
               console.log('button index clicked: ' + buttonIndex);
               
               if (buttonIndex==1) {
               //kamera 1
               resimcek();
               
               }
               
               if (buttonIndex==2) {
               
               // galeri 2
               resimsec();
               
               }
               
               });
};
function chooseImageSheet() {
    var options = {
        'androidTheme' : window.plugins.actionsheet.ANDROID_THEMES.THEME_HOLO_LIGHT,
        'title': 'Resim seçin',
        'buttonLabels': ['Kamera', 'Galeri'],
        'addCancelButtonWithLabel': 'İptal',
        'androidEnableCancelButton' : true,
        'winphoneEnableCancelButton' : true,
    };
    window.plugins.actionsheet.show(options, callback);
}

$('#d1_kamera').bind('click', function(){
                     //resimsec();
                     chooseImageSheet() ;
                     });

function mesaj_resimler_sil() {
    console.log('clear images clicked');
    
    
    $('#d1_image').attr('src','');
    $('#d2_image').attr('src','');
    $('#d3_image').attr('src','');
    $('#d4_image').attr('src','');
    $('#d5_image').attr('src','');
    
    $('#d1_image').hide();
    $('#d2_image').hide();
    $('#d3_image').hide();
    $('#d4_image').hide();
    $('#d5_image').hide();
    
    
    $('#d1').attr('value','');
    $('#d2').attr('value','');
    $('#d3').attr('value','');
    $('#d4').attr('value','');
    $('#d5').attr('value','');
    
    
    div_cagir('#hasta_arama_sayfasi');
    
    div_cagir('#hasta_mesaj_gonder');
    console.log('clear images ok');
}
$('#d1_sil').bind('click', function(){
                  mesaj_resimler_sil();
                  });


function mesaj_gonder(){
    
    
    
    if($('#mesaj_konusu').val()==''){
        alert('Lütfen Mesaj Konusunu Giriniz!');
        $('#mesaj_konusu').focus();
        return false;
    }
    if($('#mesaj_detayi').val()==''){
        alert('Lütfen Mesaj Detayini Giriniz!');
        $('#mesaj_detayi').focus();
        return false;
    }
    var formData=new FormData($('#mesaj_gonder_form')[0]);
    
    //alert($("uploads")[0].files[0].size);
    
    sdata=geturlservice();
    urlService=sdata['urlService'];
    urlStr=urlService+'mobil_mesaj_gonder.aspx';
    console.log ('url_service:'+urlStr);
    
    //return false;
    $.ajax({
           url: urlStr,
           type: "POST",
           data: formData,
           beforeSend: function(){
           $('.loading').show();
           },
           success: function (datastr){
           
           console.log ('mesaj gonder return:'+datastr);
           var datas = $.parseJSON(datastr);
           alert(datas['liste']['Bildirim']);
           if(datas['liste']['Sonuc']==1){
           mesaj_resimler_sil();
           $('#mesaj_konusu').val('');
           $('#mesaj_detayi').val('');
           doktor_hasta_detayini_goster(localStorage.getItem("hasta_giris_telno"),'','#hasta_arama_sayfasi', '');
           }
           else {
           alert('Bir sorun oluştu! '+datas['liste']['Bildirim']);
           }
           $('.loading').hide();
           
           },
           cache: false,
           contentType: false,
           processData: false			
           
           });	
    return false;
}

function mesajgonder_set_hasta_ids(hasta_id,doktor_id) {
    $('#mesaj_gonder_h').val(hasta_id);
    $('#mesaj_gonder_p').val(doktor_id);
    
    son_hasta_adi=dataliste['Ad']+' '+dataliste['Soyad'];
    son_hasta_id=dataliste['ID'];
    
    if (app) navbar.settitle(son_hasta_adi);
    
}
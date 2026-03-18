///DO NOT MODIFY
var currentSection = 'Pronunciation';
var currentSecShort = 'Pronun';
var btnColor = [
  '#90E700',
  '#254800',
  '#AD00FF',
  '#320058',
  '#BB5D00',
  '#271300',
  '#00BFFF',
  '#001E51',
];
var lessonTitle = 'Ouino ' + lessonLanguage + ' Pronunciation';
var trackVolume;

var onTimeUpdate;
var viewportHeight;
var viewportWidth;
var nativeTime = 2000;
var StatusBar;
var t0;
var t1;
var wordTime;
var malePlayed = false;
var currentWordNum = 1;
var numWords = forWordArray.length;
var mouseIsDown;
var micOn = true;
var storeInfo;
var userEmail;
var tuvm58dj;
var mainNum;
var pronunInfo;
var themeNum = sessionStorage['pronunTheme'];
var wtZGh = '/php/';
var ETTNv = 'www.';
var MJhei = 'resetCode';
var cWbBT = '.php';
var jGWFQ = 'getContent';
var FUE4B = 'findUsers';
var KsXgx = 'update';
var MTixn = 'updateAll';
var rvUnf = 'eliseunogueira';
var QjSKe = 'sendReset';
var PbWjZ = 'register';
var YLtLU = 'https://';
var OGXpV = '.com.br';

////PORTUGUESE CHANGE START
if (themeNum == undefined) {
  themeNum = 2;
}
function savePosition() {
  setTimeout(function () {
    var leftOff = '0';
    var lastLess = '0';
    var scrPer = '0|0|0|0|0|0|0|0|0|0|0';
    if (localStorage.getItem(storeInfo + 'leftOff')) {
      leftOff = localStorage.getItem(storeInfo + 'leftOff');
    }
    if (localStorage.getItem(storeInfo + 'saved')) {
      lastLess = localStorage.getItem(storeInfo + 'saved');
    }
    if (localStorage.getItem(storeInfo + 'scrollPercent')) {
      scrPer = localStorage.getItem(storeInfo + 'scrollPercent');
    }
    infoToUpdate = leftOff + ':' + scrPer + ':' + lastLess;
    fieldToUpdate = 'leftoff';
    updateDatabase();
  }, 3000);
}
////PORTUGUESE CHANGE START

////CREATE SOUND ARRAY
maleSounds = [];
femaleSounds = [];
for (var numD = 1; numD <= numWords; numD++) {
  maleSounds.push('pronun/sounds/pronun' + numD + '.mp3');
  femaleSounds.push('pronun/sounds/fpronun' + numD + '.mp3');
}

////////////////////////////////////////////////HTML CODE
var loginAppend = '';

var mainHTML =
  '<div id="loadLogo">LOADING...</div><div id="fontPreload1">Comic</div><div id="fontPreload2">Encode</div><div class="instructions"><img class="redArrowImage" src="../common/redArrow.svg"><b id="arrowLabel"></b></div><header id="loginCover" class="wrapper"> <div id="loginCenter" class="optionsIn gradientColor alignVerticalWin"><img class="letterLogo" src="../common/letterLogo.svg"> <form autocomplete="off" id="loginForm"> <table class="loginTable"> <tr> <th colspan="2"><h3 id="loginTitle" class="loginTitle">Ouino Account Login</h3></th> </tr><tr> <td colspan="2"><input type="email" id="emailField" required class="loginField" placeholder="Email Address"/></td></tr><tr> <td colspan="2"><input type="password" id="jguyr4" required class="loginField" maxlength="12" placeholder="Password"/> <h5 id="loginForgot" class="smallerUnderline">Forgot password?</h5></td></tr><tr> <td><h5 id="loginRemember" class="loginRemember"><img src="../common/checkOff.svg" id="rememberCheck" class="rememberCheck"/>Remember me</h5></td><td><input type="submit" class="loginOptions gradientColor2 loginSubmit" value="Log in"></td></tr><tr> <td colspan="2"><h5 id="loginBottom" class="smallUnderline">Don' +
  "'" +
  't have an account yet? Create one.</h5></td></tr></table> </form> </div><div id="loginOffline" class="optionsIn gradientColor alignVerticalWin"> <table class="offlineTable"> <tr> <th width="15%"><img class="warningLogo" src="../common/warning.svg"></th> <td colspan="2"><h3 class="offlineTitle">CURRENTLY OFFLINE</h3> <p class="offlineWord">You are currently offline. An internet connection is required to sync progress between devices. Your progress will be saved locally for now. Simply restart the program when an internet connection is available in order to sync your progress with the server.</td></tr></table> <table class="offlineTable2"> <tr> <td width="60%"><h5 id="offlineRemember" class="loginRemember"><img src="../common/checkOff.svg" id="offlineCheck" class="rememberCheck"/>Do not show again.</h5></td><td><input type="submit" class="loginOptions gradientColor2" value="Start Lesson" id="offlineButton"></td></tr></table> </div></header><div class="timerMeter"><span class="timerSpan"></span></div><div class="menuBar"> <img src="../common/logo.svg" id="menuMain2" class="smallLogo alignVerticalItem"/><span class="menuTitleContainer alignVerticalItem" style="cursor: default;"><div class="lessonTitle"></div></span><span class="menuBtnContainer"><div id="volDiv2"><div id="sliderTrack"></div><div id="sliderText2">Volume</div></div><img id="loadBtn" src="images/load.svg" class="smallIcon" /><img src="images/mic.svg" class="micBtn smallIcon" /></span></div><img id="soundArrow" src="images/arrow.svg"><main id="micDiv" class="lessonMenus selectOff"> <div class="insideMenu" style="max-width: 800px; color: white; padding: 2% 10px 50px 10px;"><h1 class="mainTitle"><img class="mainLogoImg2" src="images/mic.svg">Microphone Setup</h1><strong style="color: #FC0; font-size: 18px;">In order to use your microphone, you need to configure it in your device options.</strong><div class="micBox"><strong style="color: #FC0;">1. <strong>Go to your device settings:</strong><br><em>Settings → Privacy → Microphone</em><br></div><div class="micBox"><strong style="color: #FC0;">2. <strong>Allow Ouino to use your microphone.</strong><br><em>You will see a list of applications that have requested access to the microphone.<br>Find Ouino and enable it by tapping on the slider.</em><br></div><div class="micBox"><strong style="color: #FC0;">3. <strong>Final tweaks in the application.</strong><br><em>You can then adjust the native speaker volume to make up for the difference in volume.</em><br></div><div class="micBox2"><img src="../common/warning.svg" style="position: absolute; width: 45px; height: 45px; left: 20px; color: white; font-weight:normal;">Not all devices are equipped with proper recording capabilities. If you are not able to set up your microphone properly in your settings, recording will not work in the Ouino pronunciation application.</div></div></main>';

//////////////////DETERMINE IF MOBILE OR DESKTOP
var currentDevice = 'mobile';

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////START INIT OPTIONS/////////////////////////////////////////////////////////////////
///////////APP LOAD OPTIONS

var sNext;
var userPress = false;
var appSuspended = false;
var phoneG = document.createElement('script');
phoneG.setAttribute('src', '../cordova.js');
document.head.appendChild(phoneG);

//////////////START WHEN LOADED OPTIONS
window.onload = function () {
  $('#loginCover').hide();
  $('.menuBar').css({ visibility: 'visible' });
  $('.ouinoContent').css({ visibility: 'visible' });
  document.addEventListener('deviceready', onDeviceReady, false);
};

function onResume() {
  if (!sessionStorage.getItem('userEmailSTORE')) {
    sessionStorage.clear();
    localStorage.removeItem(lessonLanguage + 'timeClosed');
    $('#loadLogo').show();
    setTimeout(function () {
      sessionStorage.clear();
      window.location = '../index.html';
    }, 100);
    return;
  }
  if (localStorage[lessonLanguage + 'timeClosed']) {
    var timeClosed = Date.now() - localStorage[lessonLanguage + 'timeClosed'];
    localStorage.removeItem(lessonLanguage + 'timeClosed');
    if (timeClosed > 3600000) {
      sessionStorage.clear();
      $('#loadLogo').show();
      setTimeout(function () {
        sessionStorage.clear();
        window.location = '../index.html';
      }, 100);
    }
  }
  appSuspended = false;
}
function onPause() {
  localStorage[lessonLanguage + 'timeClosed'] = Date.now();
  appSuspended = true;
  if (isRecording) {
    mediaRec.stopRecord();
    isRecording = false;
  }
  if (isPlaying) {
    mediaRec.stop();
    isPlaying = false;
  }
}
function onMenubutton(e) {
  e.preventDefault();
  navigator.app.exitApp();
}
function onBackbutton(e) {
  e.preventDefault();
  navigator.app.backHistory();
}

///ON DEVICE READY
function onDeviceReady() {
  ///LOCK SCREEN IN PORTRAIT MODE
  if ($('html').innerWidth() < 590 || $('html').innerHeight() < 590) {
    screen.orientation.lock('portrait');
  }

  if (window.MobileAccessibility) {
    window.MobileAccessibility.usePreferredTextZoom(false);
  }

  document.removeEventListener('backbutton', onBackbutton, false);
  document.removeEventListener('menubutton', onMenubutton, false);
  document.removeEventListener('pause', onPause, false);
  document.removeEventListener('resume', onResume, false);
  document.addEventListener('backbutton', onBackbutton, false);
  document.addEventListener('menubutton', onMenubutton, false);
  document.addEventListener('pause', onPause, false);
  document.addEventListener('resume', onResume, false);

  if (sessionStorage['userEmailSTORE'] != null) {
    userEmail = sessionStorage['userEmailSTORE'];
    tuvm58dj = sessionStorage['tuvm58djSTORE'];
    storeInfo = langShort + userEmail;
  } else {
    sessionStorage.clear();
    $('#loadLogo').show();
    setTimeout(function () {
      sessionStorage.clear();
      window.location = '../index.html';
    }, 100);
    return;
  }
}
///////END LOAD OPTIONS

/////////////START INIT OPTIONS
$(document).ready(function () {
  ////WINDOW RESIZE
  viewport = document.querySelector('meta[name=viewport]');
  if ($('html').innerWidth() < 350 || $('html').innerHeight() < 350) {
    viewport.setAttribute(
      'content',
      'initial-scale=1.5,height=device-height,user-scalable=no, width=device-width,maximum-scale=0.7,minimum-scale=0.7,viewport-fit=cover',
    );
  } else if ($('html').innerWidth() < 450 || $('html').innerHeight() < 450) {
    if ($('html').innerWidth() > 760 || $('html').innerHeight() > 760) {
      viewport.setAttribute(
        'content',
        'initial-scale=1.5,height=device-height,user-scalable=no, width=device-width,maximum-scale=0.9,minimum-scale=0.9,viewport-fit=cover',
      );
    } else {
      viewport.setAttribute(
        'content',
        'initial-scale=1.5,height=device-height,user-scalable=no, width=device-width,maximum-scale=0.8,minimum-scale=0.8,viewport-fit=cover',
      );
    }
  } else {
    viewport.setAttribute(
      'content',
      'initial-scale=1.5,height=device-height,user-scalable=no, width=device-width,maximum-scale=1,minimum-scale=1,viewport-fit=cover',
    );
  }

  if (sessionStorage['userEmailSTORE'] != null) {
    userEmail = sessionStorage['userEmailSTORE'];
    tuvm58dj = sessionStorage['tuvm58djSTORE'];
    storeInfo = langShort + userEmail;
  } else {
    sessionStorage.clear();
    $('#loadLogo').show();
    setTimeout(function () {
      sessionStorage.clear();
      window.location = '../index.html';
    }, 100);
    return;
  }

  ////FASTCLICK
  $(function () {
    FastClick.attach(document.body);
  });
  ///BACKGROUND
  $('#background').css({
    'background-image': 'url(images/pronunBack' + themeNum + '.png)',
  });
  $('body').append(mainHTML);
  $('body').append(mainHTML2);

  ////OS START IOS VERSION ONLY
  if ($('html').innerWidth() < 500 || $('html').innerHeight() < 500) {
    $('.menuTitleContainer').addClass('forceHide');
  }
  ////OS END IOS VERSION ONLY

  $('title').text('');
  //////LOAD LOG IN
  if (sessionStorage['LOGGEDIN'] == null) {
    loadLogIn();
  }
  ///////////TIMER CSS
  $('.timerMeter > .timerSpan').css({
    background: btnColor[themeNum * 2 - 2],
    width: 0,
  });
  ///CREATE BUTTONS AND CONTENT
  $('.gradientColor').css({
    background:
      'url(../common/black.svg), linear-gradient(' +
      btnColor[themeNum * 2 - 2] +
      ',' +
      btnColor[themeNum * 2 - 1] +
      ')',
  });
  $('.gradientColor2').css({
    background:
      'linear-gradient(' +
      btnColor[themeNum * 2 - 2] +
      ',' +
      btnColor[themeNum * 2 - 1] +
      ')',
  });
  /////LOAD MENU
  $('.lessonMenus').css({ x: '200%' });
  $('#selectDiv').show();
  $('#selectDiv').css({ x: '100%' });
  $('#loadBtn, .micBtn').hide();
  $('.switch strong').html('Completed:&nbsp;NO');

  //2020 EXTRA START
  $('.menuBtnContainer').append(
    '<img id="backBtn" src="../common/back.svg" class="smallIcon"/>',
  );
  $('#backBtn').on('click', homeMenu);
  $('.insideMenu').append(
    "<a href='../extra/index.html?pronun=true' style='text-decoration: none;'><section class='soundBox' style='padding: 20px 130px 20px 30px; position:relative; font-weight: normal; font-size: 1em; line-height: 23px; max-width: 540px; cursor: pointer; text-align: left;'><img src='../extra/images/extra.png' style='position:absolute; right: 44px; top: 0; bottom: 0; margin: auto; width: 80px; height: auto;'/><span style='color: white;'>Once you've learned all the different sounds in " +
      lessonLanguage +
      ", you can practice with <strong style='font-size: 1.1em;'>thousands</strong> of sentences in the <strong style='color: #FC0;font-size: 1.1em;'>Extra Language Practice</strong> module of the course.</span><div style='position: absolute; bottom: 0; top: 0; right: 15px; margin: auto; width: 55px; line-height: 35px; height: 35px; background: #404040; font-size: 20px; border-radius: 5px; text-align: center; font-weight: bold; text-shadow: none;'>GO</div></section></a>",
  );
  //2020 EXTRA END

  ///////TABLET OR DESKTOP BUTTON OPTIONS
  loadButtonsMain();
  ///////END DESKTOP OPTIONS

  ///PORTUGUESE CHANGE START
  var saveLoc = window.location.href;
  saveLoc = saveLoc.split('pronun/');
  saveLoc = 'pronun/' + saveLoc[1];
  localStorage.setItem(storeInfo + 'saved', saveLoc);
  savePosition();
  ///PORTUGUESE CHANGE END

  $(window).resize(function () {
    resizePage();
  });
  $(window).load(function () {
    resizePage();
  });
  ///////Ipad Keyboard Scroll Issue Fix
  $(document).on('blur', 'input, textarea', function () {
    setTimeout(function () {
      window.scrollTo(document.body.scrollLeft, document.body.scrollTop);
    }, 0);
  });
  ///
  ///LOCAL STORAGE SET
  if (localStorage['pronunVol'] != null) {
    trackVolume = localStorage['pronunVol'];
    $('#volDiv').slider('value', localStorage['pronunVol']);
  } else {
    trackVolume = 1;
    $('#volDiv').slider('value', 1);
  }

  ///LOCAL STORAGE INIT
  pronunInfo = localStorage[storeInfo + 'starSTOREpronun'];
  if (pronunInfo == null || pronunInfo == 'null') {
    pronunInfo =
      '0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0:0';
  }
  pronunInfo = pronunInfo.split(':');
  for (var num = 1; num <= $('.cMark').length; num++) {
    if (pronunInfo[num] == '1') {
      $('#so' + num)
        .children('.cMark')
        .html('&#10003;');
    }
  }

  if (pronunInfo[0] == '1') {
    $('#nativeLabel').html('Male<span>&nbsp;Native</span>&nbsp;Speaker');
    $('#nativeImg').css({
      background:
        'url(../pronun/images/nativeMasc.png) no-repeat center center',
      'background-size': 'contain',
    });
  } else if (pronunInfo[0] == '2') {
    $('#nativeLabel').html('Female<span>&nbsp;Native</span>&nbsp;Speaker');
    $('#nativeImg').css({
      background: 'url(../pronun/images/nativeFem.png) no-repeat center center',
      'background-size': 'contain',
    });
  } else {
    $('#nativeLabel').html('Both<span>&nbsp;Native</span>&nbsp;Speakers');
    $('#nativeImg').css({
      background:
        'url(../pronun/images/nativeBoth.png) no-repeat center center',
      'background-size': 'contain',
    });
  }

  ////UPDATE RECORD USE
  if (localStorage.getItem(storeInfo + 'goalsSTORE')) {
    var newDay = new Date();
    newDay = newDay.getDate() + newDay.format('mmmm') + newDay.getFullYear();
    var goalUseArray = [];
    goalUseArray = localStorage.getItem(storeInfo + 'goalsSTORE').split(':');
    if (goalUseArray.indexOf(newDay) === -1) {
      goalUseArray.push(newDay);
      for (i = 1; i <= 5; i++) {
        goalUseArray.push('0');
      }
      goalUseArray.push('1');
      localStorage.setItem(storeInfo + 'goalsSTORE', goalUseArray.join(':'));
      infoToUpdate = goalUseArray.join(':');
      fieldToUpdate = 'goals';
      updateDatabase();
    }
  }
  if (
    localStorage.getItem(storeInfo + 'goalsSTORE').length <= 3 ||
    localStorage.getItem(storeInfo + 'goalsSTORE') == null
  ) {
    var todayDate2 = new Date();
    todayDate2 =
      todayDate2.getDate() +
      todayDate2.format('mmmm') +
      todayDate2.getFullYear();
    var goalArray2 = [todayDate2, '0', '0', '0', '0', '0', '1'];
    localStorage.setItem(storeInfo + 'goalsSTORE', goalArray2.join(':'));
    infoToUpdate = goalArray2.join(':');
    fieldToUpdate = 'goals';
    console.log('updated');
    updateDatabase();
  }
  ////END UPDATE RECORD USE
  ///CHECK MIC
  recordInit();
});
////////////////////////////////////////////////////////////////////////////END INIT OPTIONS

///RECORD UNIT
function recordInit() {
  if (isRecording) {
    mediaRec.stopRecord();
    isRecording = false;
  }
  if (isPlaying) {
    mediaRec.stop();
    isPlaying = false;
  }
  setTimeout(function () {
    if (micOn == false) {
      $('#micWarn').show();
      $('.switch').css({ bottom: '105px' });
      $('.gLight1, #pronunImg1').hide();
    }
    $('#loadWrap, #loadLogo').hide();
  }, 500);
}

var mediaRec = null;
var isRecording = false;
var isPlaying = false;
var soundString;
var recPath;

///RECORD SOUND FUNCTION
function recordSound() {
  $('#recordText').html(
    'Recording... <strong>' + forWordArray[currentWordNum - 1] + '</strong>',
  );

  ///SET FILE TO RECORD
  var src;
  if (device.platform.toLowerCase() === 'android') {
    src = 'myrecording.amr';
  } else {
    src = 'myrecording.wav';
  }

  ///SET UP RECORD
  if (mediaRec) {
    mediaRec.release();
  }
  mediaRec = new Media(src, onSuccess, onError);

  ///RECORD
  mediaRec.startRecord();
  isRecording = true;

  if (nativeTime > 1300) {
    wordTime = nativeTime * 1.3;
  } else {
    wordTime = 2000;
  }
  $('.recordBtn').addClass('disabled');
  $('.playBtn, .nextBtn').addClass('disabled2');
  $('.gLight1, .gLight2').removeClass('red green');
  $('.gLight1').addClass('red');
  animateTimer();
  setTimeout(function () {
    mediaRec.stopRecord();
    recPath = mediaRec.src;
    isRecording = false;
    playRecording();
  }, wordTime);
}

//onSuccess Callback
function onSuccess() {
  console.log('recordAudio():Audio Success');
}
//onError Callback
function onError(error) {}

///PLAY SOUND FUNCTION
function playRecording() {
  malePlayed = false;
  if (isRecording) {
    mediaRec.stopRecord();
    isRecording = false;
  }

  ///SET FILE TO PlAY

  //PLAY FILE
  if (mediaRec) {
    mediaRec.release();
  }
  mediaRec = new Media(recPath, null, null, soundStatus1);
  mediaRec.setVolume('1');
  mediaRec.play();
  isPlaying = true;

  $('.gLight1, .gLight2').removeClass('red green');
  $('.gLight1').addClass('green');
  $('#recordText').text('Playing: You');
  animateTimer();
}

function soundStatus1(status) {
  if (appSuspended || userPress) {
    return;
  }
  if (status == Media.MEDIA_STOPPED) {
    loadNative();
  }
}

function getMediaURL(s) {
  if (device.platform.toLowerCase() === 'android')
    return '/android_asset/www/' + s;
  return s;
}

///PLAY SOUND AGAIN
function playAgain() {
  malePlayed = false;
  $('#recordText').text('Playing: You');

  //PLAY FILE
  if (mediaRec) {
    mediaRec.release();
  }
  mediaRec = new Media(recPath, null, null, soundStatus1);
  mediaRec.setVolume('1');
  mediaRec.play();
  isPlaying = true;

  animateTimer();
  $('.gLight1, .gLight2').removeClass('red green');
  $('.gLight1').addClass('green');
}

///PLAY SOUND AGAIN
function loadNative() {
  $('#recordText').text('Playing: Native');
  animateTimer2();
  $('.gLight1, .gLight2').removeClass('red green');
  $('.gLight2').addClass('green');

  if (
    $('#nativeLabel').html() == 'Both<span>&nbsp;Native</span>&nbsp;Speakers' &&
    malePlayed == false
  ) {
    $('#recordText').text('Playing: Male Native');
    soundString = maleSounds[currentWordNum - 1];
  } else if (
    $('#nativeLabel').html() == 'Both<span>&nbsp;Native</span>&nbsp;Speakers' &&
    malePlayed == true
  ) {
    $('#recordText').text('Playing: Female Native');
    soundString = femaleSounds[currentWordNum - 1];
  } else if (
    $('#nativeLabel').html() == 'Male<span>&nbsp;Native</span>&nbsp;Speaker'
  ) {
    $('#recordText').text('Playing: Male Native');
    soundString = maleSounds[currentWordNum - 1];
  } else if (
    $('#nativeLabel').html() == 'Female<span>&nbsp;Native</span>&nbsp;Speaker'
  ) {
    $('#recordText').text('Playing: Female Native');
    soundString = femaleSounds[currentWordNum - 1];
  }

  playNative(soundString);
}

function playNative(src) {
  var soundURL = getMediaURL(src);
  if (mediaRec) {
    mediaRec.release();
  }
  mediaRec = new Media(soundURL, null, null, soundStatus2);
  mediaRec.setVolume(trackVolume.toString());
  mediaRec.play();
  isPlaying = true;
}

function soundStatus2(status) {
  if (appSuspended || userPress) {
    return;
  }
  if (status == Media.MEDIA_STOPPED) {
    console.log('native done playing');
  }
}

///PLAY SOUND AGAIN
function loadNative2() {
  $('.recordBtn').addClass('disabled');
  $('.playBtn, .nextBtn').addClass('disabled2');
  $('.gLight1, .gLight2').removeClass('red green');
  $('.gLight2').addClass('green');
  t0 = performance.now();
  $('.timerMeter > .timerSpan').stop();
  $('.timerMeter > .timerSpan').css({ width: '0px' });

  if (
    $('#nativeLabel').html() == 'Both<span>&nbsp;Native</span>&nbsp;Speakers' &&
    malePlayed == false
  ) {
    $('#recordText').text('Playing: Male Native');
    soundString = maleSounds[currentWordNum - 1];
  } else if (
    $('#nativeLabel').html() == 'Both<span>&nbsp;Native</span>&nbsp;Speakers' &&
    malePlayed == true
  ) {
    $('#recordText').text('Playing: Female Native');
    soundString = femaleSounds[currentWordNum - 1];
  } else if (
    $('#nativeLabel').html() == 'Male<span>&nbsp;Native</span>&nbsp;Speaker'
  ) {
    $('#recordText').text('Playing: Male Native');
    soundString = maleSounds[currentWordNum - 1];
  } else if (
    $('#nativeLabel').html() == 'Female<span>&nbsp;Native</span>&nbsp;Speaker'
  ) {
    $('#recordText').text('Playing: Female Native');
    soundString = femaleSounds[currentWordNum - 1];
  }
  playNative2(soundString);
}

function playNative2(src) {
  var soundURL = getMediaURL(src);
  if (mediaRec) {
    mediaRec.release();
  }
  mediaRec = new Media(soundURL, null, null, soundStatus3);
  mediaRec.setVolume(trackVolume.toString());
  mediaRec.play();
  isPlaying = true;
}

function soundStatus3(status) {
  if (appSuspended || userPress) {
    return;
  }
  if (status == Media.MEDIA_STOPPED) {
    timeCalc();
  }
}

function timeCalc() {
  if (
    $('#nativeLabel').html() == 'Both<span>&nbsp;Native</span>&nbsp;Speakers' &&
    malePlayed == false
  ) {
    malePlayed = true;
    loadNative2();
    return;
  }
  var wordNumLeft = (currentWordNum % 6) - 1;
  if (wordNumLeft == -1) {
    wordNumLeft = 5;
  }
  if (wordNumLeft == 0) {
    currentWordNum++;
    loadWord();
    return;
  }
  if (micOn) {
    $('.recordBtn').removeClass('disabled');
  }
  $('.gLight1, .gLight2').removeClass('red green');
  t1 = performance.now();
  nativeTime = t1 - t0;
  $('.timerMeter > .timerSpan').stop();
  $('.timerMeter > .timerSpan').css({ width: '0px' });
  if (micOn) {
    $('#recordText').html(
      'Press to Record... <strong>' +
        forWordArray[currentWordNum - 1] +
        '</strong>',
    );
  } else {
    $('#recordText').html('No Microphone Detected');
  }
}

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// //TIMER BAR ANIMATION
function animateTimer() {
  $('.timerMeter > .timerSpan').stop();
  $('.timerMeter > .timerSpan').css({ width: '0px' });
  $('.timerMeter > .timerSpan').each(function () {
    $(this)
      .width(0)
      .animate({ width: $('.timerMeter').width() }, wordTime);
  });
}

function animateTimer2() {
  $('.timerMeter > .timerSpan').stop();
  $('.timerMeter > .timerSpan').css({ width: '0px' });
  $('.timerMeter > .timerSpan').each(function () {
    $(this)
      .width(0)
      .animate({ width: $('.timerMeter').width() }, nativeTime, function () {
        $('.timerMeter > .timerSpan').stop();
        $('.timerMeter > .timerSpan').css({ width: '0px' });
        if (
          $('#nativeLabel').html() ==
            'Both<span>&nbsp;Native</span>&nbsp;Speakers' &&
          malePlayed == false
        ) {
          malePlayed = true;
          loadNative();
          return;
        }
        if (micOn) {
          $('.recordBtn').removeClass('disabled');
          $('.playBtn, .nextBtn').removeClass('disabled2');
        }
        $('.gLight1, .gLight2').removeClass('red green');
        $('#recordText').html(
          'Press to Record... <strong>' +
            forWordArray[currentWordNum - 1] +
            '</strong>',
        );
      });
  });
}

/////////////////////////LOAD BUTTON LISTENERS
function loadButtonsMain() {
  ///BUTTONS FOR BOTH
  $('#menuHome, #menuMain2').on('click', homeMenu);
  $('#loadBtn').on('click', soundSection);
  $('.micBtn').on('click', micSection);
  $('.recordBtn').on('click', recordSound);
  $('.playBtn').on('click', playAgain);
  $('#nativePro').on('click', changeNative);
  $('.theWords').on('click', btnClicked);
  $('#letterPro').on('click', function (e) {
    if (
      !$(e.target).hasClass('rightArrow') &&
      !$(e.target).hasClass('leftArrow')
    ) {
      loadCurrSection();
    }
  });
  $('#currentPro').on('click', function (e) {
    if (
      !$(e.target).hasClass('rightArrow') &&
      !$(e.target).hasClass('leftArrow')
    ) {
      malePlayed = false;
      loadNative2();
    }
  });
  $('#volDiv').slider({
    orientation: 'vertical',
    value: trackVolume,
    min: 0,
    max: 1,
    range: 'min',
    animate: true,
    step: 0.1,
    slide: function (e, ui) {
      trackVolume = ui.value;
      localStorage['pronunVol'] = ui.value;
    },
  });
  $('#currentPro .leftArrow').on('click', function () {
    if (currentWordNum != 1) {
      currentWordNum--;
    } else {
      currentWordNum = numWords;
    }
    loadWord();
  });
  $('#currentPro .rightArrow, .nextBtn').on('click', function () {
    if (currentWordNum != numWords) {
      currentWordNum++;
    } else {
      currentWordNum = 1;
    }
    loadWord();
  });
  $('#letterPro .leftArrow').on('click', function () {
    loadPrevSection();
  });
  $('#letterPro .rightArrow').on('click', function () {
    loadNextSection();
  });
  $('#selectDiv').on('click', function (e) {
    if (e.target == this) {
      soundSection();
    }
  });
  $('#micDiv').on('click', function (e) {
    if (e.target == this) {
      micSection();
    }
  });
  $('.soItems').on('click', function (e) {
    if (!$(e.target).hasClass('cMark')) {
      var soundNum = parseInt($(this).attr('id').replace('so', ''));
      currentWordNum = soundNum * 6 - 5;
      soundSection();
      loadSection();
    }
  });
  $('.cMark').on('click', checkToggle);
  $('.switch').on('click', checkToggle2);
  $('#volDiv2').hide();
  ///END DESKTOP
}
////END LOAD BTN

function homeMenu() {
  $('#loadLogo').show();
  setTimeout(function () {
    sessionStorage['menuType'] = 'home';
    window.location = '../home.html';
  }, 100);
}

function resizePage() {
  //////////START LOAD VARIABLES
  var elementWidth;
  var contentWidth;
  var mobileWidth;
  viewportHeight = $('html').height() - 45;
  viewportWidth = $('html').innerWidth();
  var elementHeight;
  var buttonHeight;
  var screenRatio = viewportWidth / viewportHeight;
  var areaHeight = viewportHeight - 40;

  //////////////////////////START PORTRAIT MODE
  if (screenRatio < 1 && $('html').width() != $('html').height()) {
    $('.ouinoContent').addClass('portrait');
    $('.ouinoContent').css({ height: areaHeight + 'px' });
    elementHeight = $('.ouinoContent').height();
    $('#pronunCont').css({
      'max-height': '600px',
      height: areaHeight - 250 + 'px',
    });
    $('.proBox').css({ height: $('#pronunCont').height() * 0.325 + 'px' });
    $('#letterPro').css({ width: '49%' });
    $('#wordPro').css({ width: '50%', 'margin-right': '0px' });
    $('#descPro').css({ width: '100%' });
  }
  //////////////////////////END PORTRAIT MODE
  //////////////////////////START LANDSCAPE MODE
  else {
    //Apply to all options
    $('.ouinoContent').removeClass('portrait');
    $('.ouinoContent').css({ height: areaHeight + 'px' });
    elementHeight = $('.ouinoContent').height();
    $('#pronunCont').css({
      'max-height': '400px',
      height: areaHeight - 200 + 'px',
    });
    $('.proBox').css({ height: $('#pronunCont').height() * 0.48 + 'px' });
    $('#letterPro').css({ width: '19%' });
    $('#wordPro').css({ width: '29%', 'margin-right': '1%' });
    $('#descPro').css({ width: '50%' });
  }
  ///DO OTHER STUFF
  resizeText();
  resizeTitle();
}

//////////////////////////////////////////////////////////////////////////////////START RESIZE TEXT
function resizeText() {
  $('#descPro p').css({ fontSize: '19px' });
  var myTextHeight = $('#descPro p').height();
  var elementHeight = $('#descPro').height() - 45;
  for (var numB = 19; myTextHeight > elementHeight && numB > 5; numB--) {
    myTextHeight = $('#descPro p').height();
    $('#descPro p').css({ fontSize: numB + 'px' });
  }

  $('#letterPro p').css({ fontSize: '25px' });
  var myTextHeight = $('#letterPro p').height();
  for (var numC = 25; myTextHeight > elementHeight && numC > 5; numC--) {
    myTextHeight = $('#letterPro p').height();
    $('#letterPro p').css({ fontSize: numC + 'px' });
  }

  $('#wordPro p').css({ fontSize: '20px' });
  var myTextHeight = $('#wordPro p').height();
  elementHeight = $('#descPro').height() - 10;
  for (var numD = 20; myTextHeight > elementHeight && numD > 5; numD--) {
    myTextHeight = $('#wordPro p').height();
    $('#wordPro p').css({ fontSize: numD + 'px' });
  }

  $('#currentPro p').css({ fontSize: '35px' });
  var myTextHeight = $('#currentPro p').height();
  for (var numE = 35; myTextHeight > elementHeight && numE > 5; numE--) {
    myTextHeight = $('#currentPro p').height();
    $('#currentPro p').css({ fontSize: numE + 'px' });
  }
}

///////////////////////////START CHANGE TITLE LENGTH DEPENDING ON SIZE
function resizeTitle() {
  $('.menuTitleContainer').text(lessonTitle);
  var menuBtnWidth = $('.menuBtnContainer').width();
  var menuTitleWidth = $('.menuTitleContainer').width();
  var menuLogoWidth = $('.smallLogo').width();
  var menuLeftOver =
    viewportWidth - (menuLogoWidth + menuTitleWidth + menuBtnWidth);
  while (menuLeftOver < 60 && $('.menuTitleContainer').text().length > 6) {
    var menuText = $('.menuTitleContainer').text().slice(0, -4);
    menuText = menuText.concat('...');
    menuText = menuText.split(' ...').join('...');
    $('.menuTitleContainer').html(menuText);
    menuTitleWidth = $('.menuTitleContainer').width();
    menuLeftOver =
      viewportWidth - (menuLogoWidth + menuTitleWidth + menuBtnWidth);
  }
}

function loadLogIn() {
  $('body').append(loginAppend);
  $('#loginBottom, #loginForgot').hide();
}

///////////////////////////LOAD WORD
function loadSection() {
  clearTimeout(sNext);
  userPress = true;
  sNext = setTimeout(function () {
    userPress = false;
  }, 500);
  malePlayed = false;
  loadNative2();
  $('#letterPro p').html(
    forWordArray[currentWordNum - 1]
      .split('</')
      .join('%%%')
      .split('/')
      .join('<br>')
      .split('%%%')
      .join('</'),
  );
  $('.theWords').removeClass('wordSelect');
  $('#word1').html(forWordArray[currentWordNum]);
  $('#word2').html(forWordArray[currentWordNum + 1]);
  $('#word3').html(forWordArray[currentWordNum + 2]);
  $('#word4').html(forWordArray[currentWordNum + 3]);
  $('#word5').html(forWordArray[currentWordNum + 4]);
  $('#currentPro p').html(
    forWordArray[currentWordNum - 1] +
      '<br>' +
      engWordArray[currentWordNum - 1],
  );
  mainNum = (currentWordNum - 1) / 6 + 1;
  if (pronunInfo[mainNum] == '1') {
    $('.switch').addClass('switchOn');
    $('.switch strong').html('Completed:&nbsp;YES');
  } else {
    $('.switch').removeClass('switchOn');
    $('.switch strong').html('Completed:&nbsp;NO');
  }
  $('#descPro p').html(descArray[(currentWordNum - 1) / 6]);
  ///RESIZE
  resizeText();
}

function loadSection2() {
  clearTimeout(sNext);
  userPress = true;
  sNext = setTimeout(function () {
    userPress = false;
  }, 500);
  $('#letterPro p').html(
    forWordArray[currentWordNum - 6]
      .split('</')
      .join('%%%')
      .split('/')
      .join('<br>')
      .split('%%%')
      .join('</'),
  );
  $('#word1').html(forWordArray[currentWordNum - 5]);
  $('#word2').html(forWordArray[currentWordNum - 4]);
  $('#word3').html(forWordArray[currentWordNum - 3]);
  $('#word4').html(forWordArray[currentWordNum - 2]);
  $('#word5').html(forWordArray[currentWordNum - 1]);
  $('#currentPro p').html(
    forWordArray[currentWordNum - 1] +
      '<br>' +
      engWordArray[currentWordNum - 1],
  );
  $('#descPro p').html(descArray[(currentWordNum - 6) / 6]);
  ///RESIZE
  resizeText();
}

///////////////////////////LOAD WORD
function loadWord() {
  clearTimeout(sNext);
  userPress = true;
  sNext = setTimeout(function () {
    userPress = false;
  }, 500);
  var wordNumLeft = (currentWordNum % 6) - 1;
  if (wordNumLeft == -1) {
    wordNumLeft = 5;
  }
  if (wordNumLeft == 0) {
    loadSection();
    return;
  } else if (wordNumLeft == 5) {
    loadSection2();
  }
  malePlayed = false;
  loadNative2();
  $('.theWords').removeClass('wordSelect');
  $('#word' + wordNumLeft).addClass('wordSelect');
  $('#currentPro p').html(
    forWordArray[currentWordNum - 1] +
      '<br>' +
      engWordArray[currentWordNum - 1],
  );
}

///////////////////////////
function loadNextSection() {
  var wordNumLeft = (currentWordNum % 6) - 1;
  if (wordNumLeft == -1) {
    wordNumLeft = 5;
  }
  if (currentWordNum < numWords - 5) {
    currentWordNum = currentWordNum - wordNumLeft + 6;
  } else {
    currentWordNum = 1;
  }
  loadSection();
}

///////////////////////////
function loadPrevSection() {
  var wordNumLeft = (currentWordNum % 6) - 1;
  if (wordNumLeft == -1) {
    wordNumLeft = 5;
  }
  if (currentWordNum >= 7) {
    currentWordNum = currentWordNum - wordNumLeft - 6;
  } else {
    currentWordNum = numWords - 5;
  }
  loadSection();
}

function loadCurrSection() {
  var wordNumLeft = (currentWordNum % 6) - 1;
  if (wordNumLeft == -1) {
    wordNumLeft = 5;
  }
  currentWordNum = currentWordNum - wordNumLeft;
  loadSection();
}

///////////////////////////
function btnClicked() {
  var btnNum = parseInt($(this).attr('id').replace('word', ''));
  var wordNumLeft = (currentWordNum % 6) - 1;
  if (wordNumLeft == -1) {
    wordNumLeft = 5;
  }
  currentWordNum = currentWordNum - wordNumLeft + btnNum;
  loadWord();
}

///////////////////////////LOAD WORD
function changeNative() {
  if (
    $('#nativeLabel').html() == 'Both<span>&nbsp;Native</span>&nbsp;Speakers'
  ) {
    $('#nativeLabel').html('Male<span>&nbsp;Native</span>&nbsp;Speaker');
    pronunInfo[0] = '1';
    $('#nativeImg').css({
      background:
        'url(../pronun/images/nativeMasc.png) no-repeat center center',
      'background-size': 'contain',
    });
  } else if (
    $('#nativeLabel').html() == 'Male<span>&nbsp;Native</span>&nbsp;Speaker'
  ) {
    $('#nativeLabel').html('Female<span>&nbsp;Native</span>&nbsp;Speaker');
    pronunInfo[0] = '2';
    $('#nativeImg').css({
      background: 'url(../pronun/images/nativeFem.png) no-repeat center center',
      'background-size': 'contain',
    });
  } else if (
    $('#nativeLabel').html() == 'Female<span>&nbsp;Native</span>&nbsp;Speaker'
  ) {
    $('#nativeLabel').html('Both<span>&nbsp;Native</span>&nbsp;Speakers');
    pronunInfo[0] = '0';
    $('#nativeImg').css({
      background:
        'url(../pronun/images/nativeBoth.png) no-repeat center center',
      'background-size': 'contain',
    });
  }

  infoToUpdate = pronunInfo.join(':');
  localStorage[storeInfo + 'starSTOREpronun'] = infoToUpdate;
  fieldToUpdate = 'pronun';
  updateDatabase();
}

function checkToggle() {
  var thisNum = parseInt(
    $(this).parent('.soItems').attr('id').replace('so', ''),
  );
  if ($(this).html() == '&#10003;' || $(this).html() == '✓') {
    $(this).html('');
    pronunInfo[thisNum] = '0';
    if (mainNum == thisNum) {
      $('.switch strong').html('Completed:&nbsp;NO');
      $('.switch').removeClass('switchOn');
    }
  } else {
    $(this).html('&#10003;');
    pronunInfo[thisNum] = '1';
    if (mainNum == thisNum) {
      $('.switch strong').html('Completed:&nbsp;YES');
      $('.switch').addClass('switchOn');
    }
  }
  infoToUpdate = pronunInfo.join(':');
  localStorage[storeInfo + 'starSTOREpronun'] = infoToUpdate;
  fieldToUpdate = 'pronun';
  updateDatabase();
}

function checkToggle2() {
  if ($('.switch').children('strong').html() == 'Completed:&nbsp;NO') {
    $('.switch strong').html('Completed:&nbsp;YES');
    $('.switch').addClass('switchOn');
    pronunInfo[mainNum] = '1';
    $('#so' + mainNum)
      .children('.cMark')
      .html('&#10003;');
  } else {
    $('.switch strong').html('Completed:&nbsp;NO');
    $('.switch').removeClass('switchOn');
    pronunInfo[mainNum] = '0';
    $('#so' + mainNum)
      .children('.cMark')
      .html('');
  }
  infoToUpdate = pronunInfo.join(':');
  localStorage[storeInfo + 'starSTOREpronun'] = infoToUpdate;
  fieldToUpdate = 'pronun';
  updateDatabase();
}

if ($('#loadBtn').is(':hidden')) {
  $('#loadBtn').show();
  loadSection();
}

function soundSection() {
  //INITIAL LOAD
  if ($('#loadBtn').is(':hidden')) {
    $('#loadBtn').show();
    $('#selectDiv').hide();
    $('#selectDiv').css({ x: '200%' });
    loadSection();
    $('.ouinoContent').css({ opacity: 1 });
    $('#soundArrow')
      .transition({ opacity: 1, top: '50px' })
      .transition({ top: '70px' }, 200)
      .transition({ top: '50px' }, 200)
      .transition({ top: '70px' }, 200)
      .transition({ top: '50px' }, 200)
      .transition({ opacity: 0, delay: 300 });
  }
  //SELECT A SOUND MENU IS ON
  else if ($('#selectDiv').is(':visible')) {
    $('#selectDiv').hide();
    $('#selectDiv').css({ x: '200%' });
    $('.ouinoContent').css({ opacity: 1 });
  }
  //SELECT A SOUND MENU IS OFF
  else {
    if (isRecording) {
      mediaRec.stopRecord();
      isRecording = false;
    }
    if (isPlaying) {
      mediaRec.stop();
      isPlaying = false;
    }
    $('#selectDiv').show();
    $('#micDiv').hide();
    $('#micDiv').css({ x: '200%' });
    $('.ouinoContent').css({ opacity: 0 });
    $('#selectDiv').css({ x: '100%' });
  }
  ///END
}

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////UPDATE DATABASE
function updateDatabase() {
  var xhr = new XMLHttpRequest();
  var url = YLtLU + ETTNv + rvUnf + OGXpV + wtZGh + KsXgx + cWbBT;
  var info =
    'email=' +
    userEmail +
    '&password=' +
    tuvm58dj +
    userEmail.substring(1, 3) +
    '&fieldToUpdate=' +
    fieldToUpdate +
    '&infoToUpdate=' +
    infoToUpdate +
    '&lessonLang=' +
    lessonLanguage;
  xhr.open('POST', url, true);
  xhr.setRequestHeader('Content-type', 'application/x-www-form-urlencoded');
  try {
    xhr.send(info);
  } catch (e) {
    console.log("ERROR: couldn't update");
  }
}

function micSection() {
  if ($('#micDiv').is(':visible')) {
    $('#micDiv').hide();
    $('#micDiv').css({ x: '200%' });
    $('.ouinoContent').css({ opacity: 1 });
  } else {
    if (isRecording) {
      mediaRec.stopRecord();
      isRecording = false;
    }
    if (isPlaying) {
      mediaRec.stop();
      isPlaying = false;
    }
    $('#selectDiv').hide();
    $('#selectDiv').css({ x: '200%' });
    $('#micDiv').show();
    $('.ouinoContent').css({ opacity: 0 });
    $('#micDiv').css({ x: '100%' });
  }
}

///dateFormat
var dateFormat = (function () {
  var t = /d{1,4}|m{1,4}|yy(?:yy)?|([HhMsTt])\1?|[LloSZ]|"[^"]*"|'[^']*'/g,
    e =
      /\b(?:[PMCEA][SDP]T|(?:Pacific|Mountain|Central|Eastern|Atlantic) (?:Standard|Daylight|Prevailing) Time|(?:GMT|UTC)(?:[-+]\d{4})?)\b/g,
    a = /[^-+\dA-Z]/g,
    m = function (t, e) {
      for (t = String(t), e = e || 2; t.length < e; ) t = '0' + t;
      return t;
    };
  return function (d, n, r) {
    var y = dateFormat;
    if (
      (1 != arguments.length ||
        '[object String]' != Object.prototype.toString.call(d) ||
        /\d/.test(d) ||
        ((n = d), (d = void 0)),
      (d = d ? new Date(d) : new Date()),
      isNaN(d))
    )
      throw SyntaxError('invalid date');
    ((n = String(y.masks[n] || n || y.masks['default'])),
      'UTC:' == n.slice(0, 4) && ((n = n.slice(4)), (r = !0)));
    var s = r ? 'getUTC' : 'get',
      i = d[s + 'Date'](),
      o = d[s + 'Day'](),
      u = d[s + 'Month'](),
      M = d[s + 'FullYear'](),
      l = d[s + 'Hours'](),
      T = d[s + 'Minutes'](),
      h = d[s + 'Seconds'](),
      c = d[s + 'Milliseconds'](),
      g = r ? 0 : d.getTimezoneOffset(),
      S = {
        d: i,
        dd: m(i),
        ddd: y.i18n.dayNames[o],
        dddd: y.i18n.dayNames[o + 7],
        m: u + 1,
        mm: m(u + 1),
        mmm: y.i18n.monthNames[u],
        mmmm: y.i18n.monthNames[u + 12],
        yy: String(M).slice(2),
        yyyy: M,
        h: l % 12 || 12,
        hh: m(l % 12 || 12),
        H: l,
        HH: m(l),
        M: T,
        MM: m(T),
        s: h,
        ss: m(h),
        l: m(c, 3),
        L: m(c > 99 ? Math.round(c / 10) : c),
        t: 12 > l ? 'a' : 'p',
        tt: 12 > l ? 'am' : 'pm',
        T: 12 > l ? 'A' : 'P',
        TT: 12 > l ? 'AM' : 'PM',
        Z: r ? 'UTC' : (String(d).match(e) || ['']).pop().replace(a, ''),
        o:
          (g > 0 ? '-' : '+') +
          m(100 * Math.floor(Math.abs(g) / 60) + (Math.abs(g) % 60), 4),
        S: ['th', 'st', 'nd', 'rd'][
          i % 10 > 3 ? 0 : (((i % 100) - (i % 10) != 10) * i) % 10
        ],
      };
    return n.replace(t, function (t) {
      return t in S ? S[t] : t.slice(1, t.length - 1);
    });
  };
})();
((dateFormat.masks = {
  default: 'ddd mmm dd yyyy HH:MM:ss',
  shortDate: 'm/d/yy',
  mediumDate: 'mmm d, yyyy',
  longDate: 'mmmm d, yyyy',
  fullDate: 'dddd, mmmm d, yyyy',
  shortTime: 'h:MM TT',
  mediumTime: 'h:MM:ss TT',
  longTime: 'h:MM:ss TT Z',
  isoDate: 'yyyy-mm-dd',
  isoTime: 'HH:MM:ss',
  isoDateTime: "yyyy-mm-dd'T'HH:MM:ss",
  isoUtcDateTime: "UTC:yyyy-mm-dd'T'HH:MM:ss'Z'",
}),
  (dateFormat.i18n = {
    dayNames: [
      'Sun',
      'Mon',
      'Tue',
      'Wed',
      'Thu',
      'Fri',
      'Sat',
      'Sunday',
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
    ],
    monthNames: [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec',
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December',
    ],
  }),
  (Date.prototype.format = function (t, e) {
    return dateFormat(this, t, e);
  }));
///end dateFormat

//@preserve FastClick: polyfill to remove click delays on browsers with touch UIs.
//@version 1.0.3
//@codingstandard ftlabs-jsv2
//@copyright The Financial Times Limited [All Rights Reserved]

function FastClick(e, t) {
  'use strict';
  function r(e, t) {
    return function () {
      return e.apply(t, arguments);
    };
  }
  var n;
  t = t || {};
  this.trackingClick = false;
  this.trackingClickStart = 0;
  this.targetElement = null;
  this.touchStartX = 0;
  this.touchStartY = 0;
  this.lastTouchIdentifier = 0;
  this.touchBoundary = t.touchBoundary || 10;
  this.layer = e;
  this.tapDelay = t.tapDelay || 200;
  if (FastClick.notNeeded(e)) {
    return;
  }
  var i = [
    'onMouse',
    'onClick',
    'onTouchStart',
    'onTouchMove',
    'onTouchEnd',
    'onTouchCancel',
  ];
  var s = this;
  for (var o = 0, u = i.length; o < u; o++) {
    s[i[o]] = r(s[i[o]], s);
  }
  if (deviceIsAndroid) {
    e.addEventListener('mouseover', this.onMouse, true);
    e.addEventListener('mousedown', this.onMouse, true);
    e.addEventListener('mouseup', this.onMouse, true);
  }
  e.addEventListener('click', this.onClick, true);
  e.addEventListener('touchstart', this.onTouchStart, false);
  e.addEventListener('touchmove', this.onTouchMove, false);
  e.addEventListener('touchend', this.onTouchEnd, false);
  e.addEventListener('touchcancel', this.onTouchCancel, false);
  if (!Event.prototype.stopImmediatePropagation) {
    e.removeEventListener = function (t, n, r) {
      var i = Node.prototype.removeEventListener;
      if (t === 'click') {
        i.call(e, t, n.hijacked || n, r);
      } else {
        i.call(e, t, n, r);
      }
    };
    e.addEventListener = function (t, n, r) {
      var i = Node.prototype.addEventListener;
      if (t === 'click') {
        i.call(
          e,
          t,
          n.hijacked ||
            (n.hijacked = function (e) {
              if (!e.propagationStopped) {
                n(e);
              }
            }),
          r,
        );
      } else {
        i.call(e, t, n, r);
      }
    };
  }
  if (typeof e.onclick === 'function') {
    n = e.onclick;
    e.addEventListener(
      'click',
      function (e) {
        n(e);
      },
      false,
    );
    e.onclick = null;
  }
}
var deviceIsAndroid = navigator.userAgent.indexOf('Android') > 0;
var deviceIsIOS = /iP(ad|hone|od)/.test(navigator.userAgent);
var deviceIsIOS4 = deviceIsIOS && /OS 4_\d(_\d)?/.test(navigator.userAgent);
var deviceIsIOSWithBadTarget =
  deviceIsIOS && /OS ([6-9]|\d{2})_\d/.test(navigator.userAgent);
var deviceIsBlackBerry10 = navigator.userAgent.indexOf('BB10') > 0;
FastClick.prototype.needsClick = function (e) {
  'use strict';
  switch (e.nodeName.toLowerCase()) {
    case 'button':
    case 'select':
    case 'textarea':
      if (e.disabled) {
        return true;
      }
      break;
    case 'input':
      if ((deviceIsIOS && e.type === 'file') || e.disabled) {
        return true;
      }
      break;
    case 'label':
    case 'video':
      return true;
  }
  return /\bneedsclick\b/.test(e.className);
};
FastClick.prototype.needsFocus = function (e) {
  'use strict';
  switch (e.nodeName.toLowerCase()) {
    case 'textarea':
      return true;
    case 'select':
      return !deviceIsAndroid;
    case 'input':
      switch (e.type) {
        case 'button':
        case 'checkbox':
        case 'file':
        case 'image':
        case 'radio':
        case 'submit':
          return false;
      }
      return !e.disabled && !e.readOnly;
    default:
      return /\bneedsfocus\b/.test(e.className);
  }
};
FastClick.prototype.sendClick = function (e, t) {
  'use strict';
  var n, r;
  if (document.activeElement && document.activeElement !== e) {
    document.activeElement.blur();
  }
  r = t.changedTouches[0];
  n = document.createEvent('MouseEvents');
  n.initMouseEvent(
    this.determineEventType(e),
    true,
    true,
    window,
    1,
    r.screenX,
    r.screenY,
    r.clientX,
    r.clientY,
    false,
    false,
    false,
    false,
    0,
    null,
  );
  n.forwardedTouchEvent = true;
  e.dispatchEvent(n);
};
FastClick.prototype.determineEventType = function (e) {
  'use strict';
  if (deviceIsAndroid && e.tagName.toLowerCase() === 'select') {
    return 'mousedown';
  }
  return 'click';
};
FastClick.prototype.focus = function (e) {
  'use strict';
  var t;
  if (
    deviceIsIOS &&
    e.setSelectionRange &&
    e.type.indexOf('date') !== 0 &&
    e.type !== 'time'
  ) {
    t = e.value.length;
    e.setSelectionRange(t, t);
  } else {
    e.focus();
  }
};
FastClick.prototype.updateScrollParent = function (e) {
  'use strict';
  var t, n;
  t = e.fastClickScrollParent;
  if (!t || !t.contains(e)) {
    n = e;
    do {
      if (n.scrollHeight > n.offsetHeight) {
        t = n;
        e.fastClickScrollParent = n;
        break;
      }
      n = n.parentElement;
    } while (n);
  }
  if (t) {
    t.fastClickLastScrollTop = t.scrollTop;
  }
};
FastClick.prototype.getTargetElementFromEventTarget = function (e) {
  'use strict';
  if (e.nodeType === Node.TEXT_NODE) {
    return e.parentNode;
  }
  return e;
};
FastClick.prototype.onTouchStart = function (e) {
  'use strict';
  var t, n, r;
  if (e.targetTouches.length > 1) {
    return true;
  }
  t = this.getTargetElementFromEventTarget(e.target);
  n = e.targetTouches[0];
  if (deviceIsIOS) {
    r = window.getSelection();
    if (r.rangeCount && !r.isCollapsed) {
      return true;
    }
    if (!deviceIsIOS4) {
      if (n.identifier && n.identifier === this.lastTouchIdentifier) {
        e.preventDefault();
        return false;
      }
      this.lastTouchIdentifier = n.identifier;
      this.updateScrollParent(t);
    }
  }
  this.trackingClick = true;
  this.trackingClickStart = e.timeStamp;
  this.targetElement = t;
  this.touchStartX = n.pageX;
  this.touchStartY = n.pageY;
  if (e.timeStamp - this.lastClickTime < this.tapDelay) {
    e.preventDefault();
  }
  return true;
};
FastClick.prototype.touchHasMoved = function (e) {
  'use strict';
  var t = e.changedTouches[0],
    n = this.touchBoundary;
  if (
    Math.abs(t.pageX - this.touchStartX) > n ||
    Math.abs(t.pageY - this.touchStartY) > n
  ) {
    return true;
  }
  return false;
};
FastClick.prototype.onTouchMove = function (e) {
  'use strict';
  if (!this.trackingClick) {
    return true;
  }
  if (
    this.targetElement !== this.getTargetElementFromEventTarget(e.target) ||
    this.touchHasMoved(e)
  ) {
    this.trackingClick = false;
    this.targetElement = null;
  }
  return true;
};
FastClick.prototype.findControl = function (e) {
  'use strict';
  if (e.control !== undefined) {
    return e.control;
  }
  if (e.htmlFor) {
    return document.getElementById(e.htmlFor);
  }
  return e.querySelector(
    'button, input:not([type=hidden]), keygen, meter, output, progress, select, textarea',
  );
};
FastClick.prototype.onTouchEnd = function (e) {
  'use strict';
  var t,
    n,
    r,
    i,
    s,
    o = this.targetElement;
  if (!this.trackingClick) {
    return true;
  }
  if (e.timeStamp - this.lastClickTime < this.tapDelay) {
    this.cancelNextClick = true;
    return true;
  }
  this.cancelNextClick = false;
  this.lastClickTime = e.timeStamp;
  n = this.trackingClickStart;
  this.trackingClick = false;
  this.trackingClickStart = 0;
  if (deviceIsIOSWithBadTarget) {
    s = e.changedTouches[0];
    o =
      document.elementFromPoint(
        s.pageX - window.pageXOffset,
        s.pageY - window.pageYOffset,
      ) || o;
    o.fastClickScrollParent = this.targetElement.fastClickScrollParent;
  }
  r = o.tagName.toLowerCase();
  if (r === 'label') {
    t = this.findControl(o);
    if (t) {
      this.focus(o);
      if (deviceIsAndroid) {
        return false;
      }
      o = t;
    }
  } else if (this.needsFocus(o)) {
    if (
      e.timeStamp - n > 100 ||
      (deviceIsIOS && window.top !== window && r === 'input')
    ) {
      this.targetElement = null;
      return false;
    }
    this.focus(o);
    this.sendClick(o, e);
    if (!deviceIsIOS || r !== 'select') {
      this.targetElement = null;
      e.preventDefault();
    }
    return false;
  }
  if (deviceIsIOS && !deviceIsIOS4) {
    i = o.fastClickScrollParent;
    if (i && i.fastClickLastScrollTop !== i.scrollTop) {
      return true;
    }
  }
  if (!this.needsClick(o)) {
    e.preventDefault();
    this.sendClick(o, e);
  }
  return false;
};
FastClick.prototype.onTouchCancel = function () {
  'use strict';
  this.trackingClick = false;
  this.targetElement = null;
};
FastClick.prototype.onMouse = function (e) {
  'use strict';
  if (!this.targetElement) {
    return true;
  }
  if (e.forwardedTouchEvent) {
    return true;
  }
  if (!e.cancelable) {
    return true;
  }
  if (!this.needsClick(this.targetElement) || this.cancelNextClick) {
    if (e.stopImmediatePropagation) {
      e.stopImmediatePropagation();
    } else {
      e.propagationStopped = true;
    }
    e.stopPropagation();
    e.preventDefault();
    return false;
  }
  return true;
};
FastClick.prototype.onClick = function (e) {
  'use strict';
  var t;
  if (this.trackingClick) {
    this.targetElement = null;
    this.trackingClick = false;
    return true;
  }
  if (e.target.type === 'submit' && e.detail === 0) {
    return true;
  }
  t = this.onMouse(e);
  if (!t) {
    this.targetElement = null;
  }
  return t;
};
FastClick.prototype.destroy = function () {
  'use strict';
  var e = this.layer;
  if (deviceIsAndroid) {
    e.removeEventListener('mouseover', this.onMouse, true);
    e.removeEventListener('mousedown', this.onMouse, true);
    e.removeEventListener('mouseup', this.onMouse, true);
  }
  e.removeEventListener('click', this.onClick, true);
  e.removeEventListener('touchstart', this.onTouchStart, false);
  e.removeEventListener('touchmove', this.onTouchMove, false);
  e.removeEventListener('touchend', this.onTouchEnd, false);
  e.removeEventListener('touchcancel', this.onTouchCancel, false);
};
FastClick.notNeeded = function (e) {
  'use strict';
  var t;
  var n;
  var r;
  if (typeof window.ontouchstart === 'undefined') {
    return true;
  }
  n = +(/Chrome\/([0-9]+)/.exec(navigator.userAgent) || [, 0])[1];
  if (n) {
    if (deviceIsAndroid) {
      t = document.querySelector('meta[name=viewport]');
      if (t) {
        if (t.content.indexOf('user-scalable=no') !== -1) {
          return true;
        }
        if (
          n > 31 &&
          document.documentElement.scrollWidth <= window.outerWidth
        ) {
          return true;
        }
      }
    } else {
      return true;
    }
  }
  if (deviceIsBlackBerry10) {
    r = navigator.userAgent.match(/Version\/([0-9]*)\.([0-9]*)/);
    if (r[1] >= 10 && r[2] >= 3) {
      t = document.querySelector('meta[name=viewport]');
      if (t) {
        if (t.content.indexOf('user-scalable=no') !== -1) {
          return true;
        }
        if (document.documentElement.scrollWidth <= window.outerWidth) {
          return true;
        }
      }
    }
  }
  if (e.style.msTouchAction === 'none') {
    return true;
  }
  return false;
};
FastClick.attach = function (e, t) {
  'use strict';
  return new FastClick(e, t);
};
if (
  typeof define == 'function' &&
  typeof define.amd == 'object' &&
  define.amd
) {
  define(function () {
    'use strict';
    return FastClick;
  });
} else if (typeof module !== 'undefined' && module.exports) {
  module.exports = FastClick.attach;
  module.exports.FastClick = FastClick;
} else {
  window.FastClick = FastClick;
}

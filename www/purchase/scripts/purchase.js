var iosSDKkeyPublic = "";
var androidSDKkeyPublic = "";



if(lessonLanguage == "Portuguese"){iosSDKkeyPublic = "appl_KMByvhBKtIMmEbGtSTFoQoIEoWh"; androidSDKkeyPublic = "goog_JcaoxwwoVvfAJBDXicZkHjLocst";}
else if(lessonLanguage == "French"){iosSDKkeyPublic = "appl_IBCQltkEBnqyMBNqzUujorziJxq";}
else if(lessonLanguage == "Spanish"){iosSDKkeyPublic = "appl_nUgDoNdykisWZeMqwhQMDOhwKeU";}
else if(lessonLanguage == "Italian"){iosSDKkeyPublic = "appl_OrQSUCjXBUPEadScTdeoteIVTPR";}
else if(lessonLanguage == "German"){iosSDKkeyPublic = "appl_pBWLCnZVhMaCFDgQBODDGfftnli";}


var userActivation=""; var userName=""; var userEmail=""; var tuvm58dj=""; var purchaseType=""; var countryCode=""; var regionCode="";
var currentLanguage = lessonLanguage;

var activeUser;

/////////////////////////

function processOrder(){

var today = new Date(); today = Math.round(today.getTime() / 1000);
if(countryCode != "CA") {regionCode = countryCode;}	
	
var info = "activation="+userActivation+"&name="+userName+"&email="+userEmail+"&password="+tuvm58dj+userEmail.substring(1,3)+"&language="+currentLanguage+"&purType="+purchaseType+"&today="+today+"&countryCode="+countryCode+"&regionCode="+regionCode;
	
$('#loginWrap, #bodyDiv, #back').hide(); $('.loader').show(); 
	
 var xhr = new XMLHttpRequest();
 var url = "https://www.ouinolanguages.com/php/regapp.php";
 xhr.open("POST", url, true);
 xhr.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
xhr.onreadystatechange = function() {	
if(xhr.readyState == 4 && xhr.status == 200) {	 
var responseArray = xhr.responseText.split(",");
if(responseArray[1] == "SUCCESS"){
///SUCCESS
$('#successWrap').show(); $('.loader').hide(); 
}
else{
///ERROR 	
alertIt("Error: Something went wrong, please contact us.");
$('#bodyDiv, #back').show(); $('.loader').hide(); 	
}}}	

xhr.onerror = function() {
  alertIt("Error: Something went wrong, please contact us.");
  $('#bodyDiv, #back').show(); $('.loader').hide(); 	
};

xhr.send(info);
	
}
//////////////////////////

$( document ).ready(function(){
	

$('#okayBtn').click(function() {
localStorage.setItem("purchased","true");	
localStorage["STAYLOGGEDIN"] = "true";
localStorage["userEmailSTORE"] = userEmail;
localStorage["tuvm58djSTORE"] = tuvm58dj;
backHome();
});	
	
$('#alert-button').click(function() {$('#alert').hide();});
$('.addCartBtn').click(function() {$('#bodyDiv').hide(); $('#loginWrap').show(); window.scrollTo({top: 0});  });
$('#lifetime .addCartBtn').click(function() {$('.loginOptions, .succSpan').hide(); $('.lifetime').show();});
$('#3month .addCartBtn').click(function() {$('.loginOptions, .succSpan').hide(); $('.3month').show();});	
$('#6month .addCartBtn').click(function() {$('.loginOptions, .succSpan').hide(); $('.6month').show();});
$('#12month .addCartBtn').click(function() {$('.loginOptions, .succSpan').hide(); $('.12month').show();});	
		
$("#get-customer-info").on("click", getInfo);
$("#restore-purchases").on("click", restorePurchase);	
	
$("#back").on("click", goBack);
$(".lang").text(currentLanguage);
$('#loginCenter	p em').click(function() {$("#privacyWrap").show();});
$('#loginCenter').addClass("loginCenter"); $('#loginWrap').addClass("loginWrap"); addSwipeCloseY('loginCenter');	
addSwipeCloseY('privacyNotice');
	

});



/*
 * Licensed to the Apache Software Foundation (ASF) under one
 * or more contributor license agreements.  See the NOTICE file
 * distributed with this work for additional information
 * regarding copyright ownership.  The ASF licenses this file
 * to you under the Apache License, Version 2.0 (the
 * "License"); you may not use this file except in compliance
 * with the License.  You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

const app = {
  // Application Constructor
  initialize: function() {
    document.addEventListener(
      "deviceready",
      this.onDeviceReady.bind(this),
      false
    );
  },

  // deviceready Event Handler
  //
  // Bind any cordova events here. Common events are:
  // 'pause', 'resume', etc.
  onDeviceReady: function() {
    this.receivedEvent("deviceready");
  },


  // Update DOM on a Received Event
  receivedEvent: function(id) {
    var parentElement = document.getElementById(id);
    var listeningElement = parentElement.querySelector(".listening");
    var receivedElement = parentElement.querySelector(".received");

    listeningElement.setAttribute("style", "display:none;");
    receivedElement.setAttribute("style", "display:block;");

    Purchases.setDebugLogsEnabled(true);
    if (window.cordova.platformId === 'ios') {
        Purchases.configureWith({ apiKey: iosSDKkeyPublic });
    } else if (window.cordova.platformId === 'android') {
        Purchases.configureWith({ apiKey: androidSDKkeyPublic });
    }
    initializePurchasesSDK();
  },

  getOfferings: function() {
    Purchases.getOfferings(
      offerings => {
        setStatusLabelText(offerings);
      },
      error => {
        setStatusLabelText(error);
      }
    );
  },

  getProducts: function() {
    Purchases.getOfferings(
      offerings => {
        var productIdentifiers = [];
        for (const [key, offering] of Object.entries(offerings.all)) {
          offering.availablePackages.forEach(package => {
            productIdentifiers.push(package.product.identifier);
          });
        }

        Purchases.getProducts(
          productIdentifiers,
          products => {
            setStatusLabelText(products);
          },
          error => {
            setStatusLabelText(error);
          }
        );
      },
      error => {
        setStatusLabelText(error);
      }
    );

  },

  getPackages: function() {
    Purchases.getPackages(
      packages => {
        setStatusLabelText(packages);
      },
      error => {
        setStatusLabelText(error);
      }
    );
  },

  getCustomerInfo: function() {
    Purchases.getCustomerInfo(
      customerInfo => {
        setStatusLabelText(customerInfo);
		getInfo();  
      },
      error => {
        setStatusLabelText(error);
      }
    );
  },

  loginRandom: function() {
    Purchases.logIn(
      "random:" + self.crypto.randomUUID(),
      info => {
        setStatusLabelText(info);
      },
      error => {
        setStatusLabelText(error);
      }
    );
  },

  loginKnown: function() {
    Purchases.logIn(
      "test",
      info => {
        setStatusLabelText(info);
      },
      error => {
        setStatusLabelText(error);
      }
    );
  },

  logOut: function() {
    Purchases.logOut(
      info => {
        setStatusLabelText(info);
      },
      error => {
        setStatusLabelText(error);
      }
    );
  },

  syncPurchases: function() {
    Purchases.syncPurchases();
    setStatusLabelText("Sync Purchases called. This method does not have a callback.");
  },

  restorePurchases: function() {
    Purchases.restorePurchases(
      info => {
        setStatusLabelText(info);
      },
      error => {
        setStatusLabelText(error);
      }
    )
  },

  canMakePayments: function() {
    Purchases.canMakePayments(
      info => {
        setStatusLabelText(info);
      },
      error => {
        setStatusLabelText(error);
      }
    )
  },

  setSubsAttributes: function() {
    Purchases.setDisplayName("Garfield");
    Purchases.setEmail("garfield@revenuecat.com");
    Purchases.setAdjustID("AdjustID");
    Purchases.setAppsflyerID("AppsflyerID");
    Purchases.setFBAnonymousID("FBAnonymousID");
    Purchases.setMparticleID("MparticleID");
    Purchases.setOnesignalID("OnesignalID");
    Purchases.setAirshipChannelID("AirshipChannelID");
    Purchases.setFirebaseAppInstanceID("FirebaseAppInstanceID");
    Purchases.setMixpanelDistinctID("MixpanelDistinctID");
    Purchases.setCleverTapID("CleverTapID");
    Purchases.setMediaSource("MediaSource");
    Purchases.setCampaign("Campaign");
    Purchases.setAdGroup("AdGroup");
    Purchases.setAd("Ad");
    Purchases.setKeyword("Keyword");
    Purchases.setCreative("Creative");
    Purchases.collectDeviceIdentifiers();
    setStatusLabelText("subscriber attributes set");
  },

  checkIntroEligibility: function() {
    Purchases.getOfferings(
      offerings => {
        var productIdentifiers = [];
        for (const [key, offering] of Object.entries(offerings.all)) {
          offering.availablePackages.forEach(package => {
            productIdentifiers.push(package.product.identifier);
          });
        }

        Purchases.checkTrialOrIntroductoryPriceEligibility(
          productIdentifiers,
          info => {
            setStatusLabelText(info);
          }
        );
      },
      error => {
        setStatusLabelText(error);
      }
    );
  },

  isAnonymous: function() {
    Purchases.isAnonymous(
      isAnonymous => {
        setStatusLabelText(isAnonymous);
      }
    );
  },

  invalidateCustomerInfoCache: function() {
    setStatusLabelText("invalidating customer info cache");
    Purchases.invalidateCustomerInfoCache();
  },

  simulatesAskToBuyInSandbox: false,
  toggleSimulatesAskToBuyInSandbox: function() {
    this.simulatesAskToBuyInSandbox = !this.simulatesAskToBuyInSandbox;
    setStatusLabelText("setting simulatesAskToBuyInSandbox to " + this.simulatesAskToBuyInSandbox);
    Purchases.setSimulatesAskToBuyInSandbox(simulatesAskToBuyInSandbox);
  },

  presentCodeRedemptionSheet: function() {
    setStatusLabelText("presenting code redemption sheet");
    Purchases.presentCodeRedemptionSheet();
  },

  beginRefundRequestForActiveEntitlement: function() {
    setStatusLabelText("beginning refund request for active entitlement");
    Purchases.beginRefundRequestForActiveEntitlement(refundRequestStatus => {
      setStatusLabelText(Purchases.REFUND_REQUEST_STATUS[refundRequestStatus]);
    }, error => {
      setStatusLabelText(error);
    });
  },

  beginRefundRequestForEntitlement: function() {
    setStatusLabelText("beginning refund request by entitlement id");
    Purchases.getCustomerInfo(
      customerInfo => {
        if (!customerInfo.entitlements.active) {
          setStatusLabelText("customer info doesn't have active entitlements");
          return;
        }
        let activeEntitlement = Object.values(customerInfo.entitlements.active)[0];
        setStatusLabelText("beginning refund request for entitlement id: " +
          activeEntitlement.identifier);
        Purchases.beginRefundRequestForEntitlement(activeEntitlement, refundRequestStatus => {
          setStatusLabelText(Purchases.REFUND_REQUEST_STATUS[refundRequestStatus]);
        }, error => {
          setStatusLabelText(error);
        });
      },
      error => {
        setStatusLabelText(error);
      }
    );
  },

  beginRefundRequestForProduct: function() {
    setStatusLabelText("beginning refund request by product id");
    Purchases.getCustomerInfo(
      customerInfo => {
        if (!customerInfo.entitlements.active) {
          setStatusLabelText("customer info doesn't have active entitlements");
          return;
        }
        let activeProductIdentifier = Object.values(customerInfo.entitlements.active)[0].productIdentifier;
        Purchases.getProducts([activeProductIdentifier], products => {
          if (!products) {
            setStatusLabelText("couldn't get products");
            return;
          }
          setStatusLabelText("beginning refund request by product id: " + products[0].identifier);
          Purchases.beginRefundRequestForProduct(products[0], refundRequestStatus => {
            setStatusLabelText(Purchases.REFUND_REQUEST_STATUS[refundRequestStatus]);
          }, error => {
            setStatusLabelText(error);
          });
        });
      },
      error => {
        setStatusLabelText(error);
      }
    );
  },

};

initializePurchasesSDK = function() {
  this.setupPurchaseButtons();
  window.addEventListener("onCustomerInfoUpdated", (info) => {
    console.log("customer info updated!");
  });
}

setupShouldPurchasePromoProductListener = function() {
  Purchases.addShouldPurchasePromoProductListener((makeDeferredPurchase) => {
    console.log("This codes executes right before making the purchase");
    makeDeferredPurchase();
  });
}

setupPurchaseButtons = function () {
  Purchases.getOfferings(
    offerings => {
      const availablePackages = offerings.current.availablePackages;
			
      availablePackages.forEach(package => {
		var pType = package.product.identifier;
		if(pType.indexOf("life") != -1){
		$(".lifetime").attr('id', package.product.identifier);
		$("#lifetime .mainPrice").text(package.product.priceString);
		$("#lifetime").fadeIn(500);	
		}
		else if(pType.indexOf("3mo") != -1){
		$(".3month").attr('id', package.product.identifier);
		$("#3month .mainPrice").text(package.product.priceString);
		var pMonth = (package.product.price / 3); pMonth = pMonth.toFixed(2);
		$("#3month .topAmount").text(package.product.priceString.charAt(0) + pMonth);
		$("#3month").fadeIn(500);		
		}  
  		else if(pType.indexOf("6mo") != -1){
		$(".6month").attr('id', package.product.identifier);
		$("#6month .mainPrice").text(package.product.priceString);
		var pMonth = (package.product.price / 6); pMonth = pMonth.toFixed(2);	
		$("#6month .topAmount").text(package.product.priceString.charAt(0) + pMonth);
		$("#6month").fadeIn(500);	
		}
		else if(pType.indexOf("12mo") != -1){
		$(".12month").attr('id', package.product.identifier);
		$("#12month .mainPrice").text(package.product.priceString);
		var pMonth = (package.product.price / 12); pMonth = pMonth.toFixed(2);
		$("#12month .topAmount").text(package.product.priceString.charAt(0) + pMonth);
		$("#12month").fadeIn(500);	
		} 

		$('.loader').hide();   
		  
        $("#" + package.product.identifier).on( "click", function() {
			
		
		
///CODE BEFORE SENDING ORDER			
userName = $("#nameFieldSet").val();
userEmail = ($("#emailFieldSet").val()).split(" ").join("");
tuvm58dj = yifzq67(($("#jguyr4Set").val()).split(" ").join(""));
tuvm58djVerify = yifzq67(($("#jguyr4Set2").val()).split(" ").join(""));
if(userName == "" || userEmail == "" || tuvm58dj == "" || tuvm58djVerify == ""){alertIt("Error: All fields are required."); return;}
else if(tuvm58dj != tuvm58djVerify){alertIt("Error: Passwords don't match."); return;}
else if(!validateEmail(userEmail)){alertIt("Error: Email address is not valid."); return;}

$('#lifetime .addCartBtn').click(function() {$('.loginOptions').hide(); $('.lifetime, .lifetimeB').show();});
$('#3month .addCartBtn').click(function() {$('.loginOptions').hide(); $('.3month, .3monthB').show();});	
$('#6month .addCartBtn').click(function() {$('.loginOptions').hide(); $('.6month, .6monthB').show();});
$('#12month .addCartBtn').click(function() {$('.loginOptions').hide(); $('.12month, .12monthB').show();});	
	
if($(".lifetime").is(":visible")){purchaseType = "life";}
else if($(".3month").is(":visible")){purchaseType = "3mo";}	
else if($(".6month").is(":visible")){purchaseType = "6mo";}	
else if($(".12month").is(":visible")){purchaseType = "12mo";}	
			
$('.loader').show(); 			
	
Purchases.setDisplayName(userName);
Purchases.setEmail(userEmail);	
///CODE BEFORE SENDING ORDER	

          Purchases.purchasePackage(package,
            customerInfo => {
			  ///CODE AFTER ORDER IS SUCCESSFUL
			  userActivation = customerInfo.originalAppUserId;
			  if(userActivation != undefined){userActivation = userActivation.split("$RCAnonymousID:").join("").slice(0, 12);}
			  else {userActivation = makeid(13);}
			  processOrder();
			  ///CODE AFTER ORDER IS SUCCESSFUL
            },
            error => {
              setStatusLabelText(error);
            });
        });
      });
    },
    error => {
      setStatusLabelText(error);
    }
  );
}

setStatusLabelText = function(myObject) {
  var objectString = JSON.stringify(myObject, null, 4);
  document.getElementById("status").innerText = objectString;
}

  function getInfo() {
    Purchases.getCustomerInfo(
      customerInfo => {
        setStatusLabelText(customerInfo);
      },
      error => {
        setStatusLabelText(error);
      }
    );
  }

 function restorePurchase() {
    Purchases.restorePurchases(
      info => {
        checkAccount();
      },
      error => {
        setStatusLabelText(error);
      }
    )
  }


app.initialize();


//////////////////////////////////////


function checkAccount() {console.log("CHECK ACCOUNT");}
function getInfo() {console.log("GET INFO");}

function backHome() {
window.location = '../init.html';
}

function goBack() {

if($("#privacyWrap").is(":visible")){$("#privacyWrap").hide();}
else if($("#loginWrap").is(":visible")){$("#loginWrap").hide();$('#bodyDiv').show();}
else{backHome();}
	
}

///ALERT MESSAGE
function alertIt(message) {$('#alert-message').text(message);$('#alert').show();}


function yifzq67(a){var b=a.replace(/[a-z]/gi,function(a){return a=String.fromCharCode(a.charCodeAt(0)+1),("{"==a||"["==a)&&(a="a"),/[aeiuo]/.test(a)&&(a=a.toUpperCase()),a});return b=b.replace("0","a").replace("1","b").replace("2","c").replace("3","d").replace("4","e").replace("5","f").replace("6","g").replace("7","h").replace("8","i").replace("9","j")}

function validateEmail(email) {var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;return re.test(email);}


function swipeAction() {goBack();}

/////SWIPE X CODE	
function addSwipeCloseX(className) {
  var elems = document.getElementsByClassName(className); var drag;
  
  for (var i = 0; i < elems.length; i++) {
    var elem = elems[i]; 
	if(!elem.classList.contains('swiper')) {   
    var initialpos = 0;
    var finalpos = 0;
    var initialleft = elem.style.left;
    var threshold = 250;
    var remove = false;
  
    function resetX(event) {
	  event.stopPropagation();	
      drag = false;
      initialpos = 0;
      finalpos = 0;
      elem.style.transform = 'none';
      elem.style.opacity = 1;
      if (remove) {
	  swipeAction();	  
      initialpos = 0;finalpos = 0;initialtop = elem.style.top;threshold = 100;remove = false;		  
	  }
    }
		
    function initX(event) {
	  event.stopPropagation();	
      var touch = event.touches && event.touches[0];
      drag = true; 
      initialpos = event.clientX || touch.pageX;
    }
  
    function updateX(event) {
	  event.stopPropagation();	
      if (drag) {
       var touch = event.touches && event.touches[0];
       finalpos = event.clientX || touch.pageX;
       var moved = finalpos - initialpos;
       elem.style.transform = 'translateX(' + moved + 'px)';
       var opacityValue = 1 - Math.pow((Math.abs(moved)/100),5)
       elem.style.opacity = opacityValue;
       remove = false
       if (Math.abs(moved) >= threshold) {
         remove = true;
       }
      }
    }
  	
	elem.parentNode.addEventListener('click',function(event) {if(event.target != this){return;} swipeAction();});	
	elem.classList.add('swiper'); 	
    elem.addEventListener('mousedown', initX);
    elem.addEventListener('mousemove', updateX);
    elem.addEventListener('mouseup', resetX);
    elem.addEventListener('mouseleave', resetX);
    elem.addEventListener('touchstart', initX);
    elem.addEventListener('touchmove', updateX);
    elem.addEventListener('touchend', resetX);
  }}
}
	
	
/////SWIPE Y CODE
function addSwipeCloseY(className) {
  var elems = document.getElementsByClassName(className); var drag;
  
  for (var i = 0; i < elems.length; i++) {
	var elem = elems[i];  
	if(!elem.classList.contains('swiper')) {  
    var initialpos = 0;
    var finalpos = 0;
    var initialtop = elem.style.top;
    var threshold = 250;
    var remove = false;
  
    function resetY(event) {
	  event.stopPropagation();	
      drag = false;
      initialpos = 0;
      finalpos = 0;
      elem.style.transform = 'none';
      elem.style.opacity = 1;
      if (remove) {
	  swipeAction();	
	  initialpos = 0;finalpos = 0;initialtop = elem.style.top;threshold = 100;remove = false;	  
	  }
    }
  
    function initY(event) {
	  event.stopPropagation();	
      var touch = event.touches && event.touches[0];
      drag = true; 
      initialpos = event.clientY || touch.pageY;
    }
  
	 function closeY() {
      event.target.parentNode.style.display = "none";
    }	
		
    function updateY(event) {
	  event.stopPropagation();	
      if (drag) {
       var touch = event.touches && event.touches[0];
       finalpos = event.clientY || touch.pageY;
       var moved = finalpos - initialpos;
       elem.style.transform = 'translateY(' + moved + 'px)';
       var opacityValue = 1 - Math.pow((Math.abs(moved)/100),5)
       elem.style.opacity = opacityValue;
       remove = false
       if (Math.abs(moved) >= threshold) {
         remove = true;
       }
      }
    }
  
	elem.parentNode.addEventListener('click',function(event) {if(event.target != this){return;} swipeAction();});
	elem.classList.add('swiper');  
    elem.addEventListener('mousedown', initY);
    elem.addEventListener('mousemove', updateY);
    elem.addEventListener('mouseup', resetY);
    elem.addEventListener('mouseleave', resetY);
    elem.addEventListener('touchstart', initY);
    elem.addEventListener('touchmove', updateY);
    elem.addEventListener('touchend', resetY);
  }}
}



///MAKE ACTIVATION KEY
function makeid(length) {
    let result = '';
    const characters = 'ABCDEFGHJKMNPQRSTUVWXYZ';
    const charactersLength = characters.length;
    let counter = 0;
    while (counter < length) {
      result += characters.charAt(Math.floor(Math.random() * charactersLength));
      counter += 1;
    }
    return result;
}

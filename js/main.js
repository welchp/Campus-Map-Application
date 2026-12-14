document.cookie = 'cross-site-cookie=bar; SameSite=lax; Secure';

var visLayers;
var clearbutton;

var monitorClearAll;
var setVisibilities;
var allFalse; 

var satellite;
var carto;
var hybrid;

var custombasemap;
var map;
var webmap;
var aerial_webmap;
var cad_webmap;
var terrain_map;
var poster_webmap;
var stamen_webmap;
var newspaper_webmap;

var view;
var viewD;
var homeBtn;
var app_popup;
var searchWidget;
var searchWidget2;
var basemapGallery;

var params;
var query;

var foodLabelClass;
var buildingsLabelClass;
var zonesLabelClass;
var parkingLabelClass;
var metroLabelClass;
var shuttleLabelClass;
var studentLifeLabelClass;
var recLabelClass;

var vtpk_lyr;
var construction_impacts_lyr;
var support_lyr;
var recycling_lyr;
var poi_lyr;
var rec_lyr;
var stops_lyr;
var zones_lyr;
var cafes_lyr;
var perks_lyr;
var labels_lyr;
var gardens_lyr;
var parking_lyr;
var shuttles_lyr;
var colleges_lyr;
var metro_bus_lyr;
var buildings_lyr;
var libraries_lyr;
var bus_route_lyr;
var ada_spaces_lyr;
var food_trucks_lyr;
var bike_repair_lyr;
var dining_halls_lyr;
var bike_parking_lyr;
var genderinclusive_lyr;
var emergency_phones_lyr;
var lactation_lyr;
var pdf_extents_lyr;
var buildingsLayerView;
var bikeshare_lyr;
var ev_charging_lyr;
var social_spaces_lyr;
var classrooms_lyr;
var computer_labs_lyr;

var foods = [];
var transportations = [];
var academics = [];
var facilities = [];
var recreations = [];
var buildings = [];
var allLayers = [];
var everyLayer = [];

var pinkMarker;
var sizeVisVar;
var greenMarker;
var yellowMarker;
var defaultMarker;
var lightBlueMarker;

var ptemplate;
var constructionpopuptemplate;
var classrooms_popup_template;
var computer_labs_popup_template;
var bldgcards;

function clickBuildingFromLookupTool() {
	var bldgcards = document.querySelectorAll('.facility-card');

	bldgcards.forEach(function (card) {
		card.addEventListener('click', function (event) {
			console.log("clicked a building card")

			// If the clicked element doesn't have the right selector, bail
			if (!event.target.matches('.facility-card')) return;
			console.log(event.target)
			if (buildings_lyr.labelsVisible == false) {
				buildings_lyr.labelsVisible = true;
			} else {
				buildings_lyr.labelsVisible = false;
			}
		}, false);
	});
}

function setBuildingLabels() {
	document.addEventListener('click', function (event) {
	// If the clicked element doesn't have the right selector, bail
	if (!event.target.matches('#label-toggle')) return;
		if (buildings_lyr.labelsVisible == false) {
			buildings_lyr.labelsVisible = true;
		} else {
			buildings_lyr.labelsVisible = false;
		}
	}, false);
}

function setBasemap() {
  $(document).ready(function(){
		var basemapSelector = $("input[type='radio'][name='basemap-selector']");
		basemapSelector.click(function() {
			var radioValue = $("input[type='radio'][name='basemap-selector']:checked").val();
			if(radioValue == 'satellite') {
			  	switchBasemap(satellite);
			} else if (radioValue == 'carto') {
				switchBasemap(carto);			
			} else {
			  if(radioValue == 'hybrid') {
			  	switchBasemap(hybrid)				
			}};
		})
  });
}

function switchBasemap(basemap){
  	console.log("view.map = " + basemap.title)
	view.map = basemap
  	allLayers.forEach(function(layers){
	    layers.forEach(function(lyr){
		  basemap.add(lyr)
		})  
	})
}

function isNotVisible(lyr){
  return lyr.visible == false
}

function groupToggle(layer_list) {	
  if (layer_list.some(isNotVisible)){
  	  layer_list.forEach(function(lyr) {
  	      lyr.visible = true
  	  })
  } else {
  	  layer_list.forEach(function(lyr) {
  	  	  lyr.visible = false
  	  })
  }
  console.log("")
}

function clearAllLayers() {
	allLayers.forEach(function(lyr){
		lyr.visible = false
	})
}

function showLegend() {
    $('#legend-button').bind('click', function(){
        $('.legend').toggleClass('hidden');
    })
}
function toggleVisibility() {
    $('.visibility-toggle-pink').bind('click', function() {
        $(this).toggleClass('pink');
    });
    $('.visibility-toggle-gold').bind('click', function() {
        $(this).toggleClass('gold');
    });
    $('.visibility-toggle-purple').bind('click', function() {
        $(this).toggleClass('purple');
    });
    $('.visibility-toggle-blue').bind('click', function() {
        $(this).toggleClass('blue');
    });
    $('.visibility-toggle-orange').bind('click', function() {
        $(this).toggleClass('orange');
    });
    $('.visibility-toggle-green').bind('click', function() {
        $(this).toggleClass('green');
    });
};

function toggleMenu() {
    $("#menu-icon-div").bind('click', function() {
        $("#mobile-menu").toggleClass("hidden")
        $("#viewDiv").toggleClass("hidden")
    	$("#footer").toggleClass("hidden")
    });
    $(".menu-bottom-border").bind('click', function() {
        $("#mobile-menu").toggleClass("hidden")
        $("#viewDiv").toggleClass("hidden")
    	$("#footer").toggleClass("hidden")
    });
}

//Layer functions
function turnOnExploreMode() {
    $('#explore-button').bind('click', function() {
        $(this).toggleClass('explore-mode-on');
    })
}

function changeVisibility(lyr){
	let initial_state = lyr.visible
    //console.log("visible was: " + lyr.visible)
    if (lyr.visible == false){
        lyr.visible = true;
        /*lyr.queryExtent().then(function(results) {
            view.goTo(results.extent);
        });*/
    } else {
        lyr.visible = false;
    }
    console.log(lyr.title + "- visible " + initial_state + " --> " + lyr.visible)
}

function expandableMenus() {
	document.addEventListener('click', function (event) {
	// If the clicked element doesn't have the right selector, bail
	if (!event.target.matches('.side-nav-title')) return;
		var menu = event.target.nextElementSibling
		if (menu.classList.contains("hidden")) {
			menu.classList.remove("hidden")
			menu.classList.add("showing")
		} else {
			menu.classList.add("hidden")
			menu.classList.remove("showing")
		}
	}, false);
}

function eyeballVis() {
	
	document.addEventListener('click', function (event) {
	// If the clicked element doesn't have the right selector, bail
	if (!event.target.matches('#dining-eyeball')) return;
		groupToggle(foods)
		if (event.target.icon == "view-hide") {
			event.target.icon = "view-visible"
			event.target.style.color = "#003c6c"
		} else {
			event.target.icon = "view-hide"
			event.target.style.color = "#999"
		}
	}, false);
}

function indicateVisibility() {
	
	document.addEventListener('click', function (event) {
	// If the clicked element doesn't have the right selector, bail
	if (!event.target.matches('.vis-check')) return;
		if (event.target.children[0].icon == "square") {
			event.target.children[0].icon = "check-square-f"
		} else {
			event.target.children[0].icon = "square"
		}
	}, false);
}

function allLayersOn(element) {
	for (i=0; i < element.nextElementSibling.children.length; i++) {
		if (element.nextElementSibling.children[i].children[0].getAttribute('class') == 'icon-ui-checkbox-checked') {
			console.log(element.nextElementSibling.children[i].children[0].getAttribute('class'))
			//pass
		} else {
			console.log(element.nextElementSibling.children[i].children[0].getAttribute('class'))
			return false
		}
	}
	return true
}
//THIS POINT
function indicateAll() {
	//event handler
	//when side-nav-title is clicked, get all children layers
	//if one is checked, make all checked, else, make all unchecked
	document.addEventListener('click', function (event) {
	if (!event.target.matches('#clear-layers-icon')) return;
		if (allLayersOn(foods)){
			for (i=0; i < foods.length; i++){
				event.target.nextElementSibling.children[i].children[0].setAttribute('class','icon-ui-checkbox-unchecked')
			}
		} else {
			for (i=0; i < event.target.nextElementSibling.children.length; i++){
				event.target.nextElementSibling.children[i].children[0].setAttribute('class','icon-ui-checkbox-checked')
			}
		}
	}, false);
}

require([
    "esri/config",
    "esri/Map",
    "esri/views/MapView",
    "esri/Basemap",
    "esri/WebMap",
    "esri/layers/Layer",
    "esri/layers/FeatureLayer",
    "esri/widgets/Search",
    "esri/widgets/Locate",
    "esri/widgets/Home",
    "esri/widgets/Popup",
    "esri/layers/support/LabelClass",
    "esri/layers/MapImageLayer",
    "esri/core/promiseUtils",
    "esri/core/watchUtils",
	"esri/core/urlUtils",
	"esri/tasks/support/Query",
	"esri/core/Collection",
	"esri/tasks/QueryTask",
	"esri/widgets/BasemapGallery",
	"esri/widgets/Bookmarks",
	"esri/widgets/Expand",
	"esri/widgets/Legend",
    "dojo/domReady!"], function(
        esriConfig, 
		Map,
		MapView,
		Basemap,
		WebMap,
		Layer,
		FeatureLayer,
		Search,
		Locate,
		Home,
		Popup,
		LabelClass,
		MapImageLayer,
		promiseUtils,
		watchUtils,
		urlUtils,
		Query,
		Collection,
		QueryTask,
		BasemapGallery,
		Bookmarks,
		Expand,
		Legend
        ) {
	
    //POPUP
    var app_popup = new Popup({
        dockEnabled: true,
        dockOptions:{
            position: "bottom-right"
        }
    });
	
	ptemplate = {
		title: "{ASSETNUM} - {BUILDINGNAME}",
		content: "<br><span style='font-size: small;'>{ADDRESS}</span><br /><span style='font-size: small;'>{CITY}, </span><span style='font-size: small;'>{STATE}, </span><span style='font-size: small;'>{expression/expr0}  <br /> </span><a href='https://www.google.com/maps/dir/?api=1&amp;origin=&amp;destination={LATITUDE},{LONGITUDE}' rel='nofollow ugc' target='_blank'><br /><img style='margin-right:6px;' src='https://img.icons8.com/003c6c/fluency-systems-filled/24/driving-directions.png' alt='driving-directions' width='24' height='24'>Get Directions</a><br /><br /><img style='margin-right:6px;' src='https://img.icons8.com/003c6c/ios-glyphs/24/share--v1.png' alt='share--v1' width='24' height='24'>Share Building Location via Webmap:<br /><a href='{BUILDINGURL}' rel='nofollow ugc' target='_blank'>{BUILDINGURL}<br /></a><br /><hr /><br /><font size='2'>DEPARTMENTS<br />{DEPARTMENTS}<br /><br />CATEGORY<br />{PRIMARYUSE}  <br /> <br />CONSTRUCTION YEAR<br />{CONSTRUCTIONYEAR}</font><br /> <br /><font size='3'><br /></font>"
	};
	
	constructionpopuptemplate = {
		title:"<span class='impact-level {ImpactLevel}'>{ImpactLevel} Impact</span>{Project}",
		content:"<div><br><p>Start Date: {BeginDate}</p><p>Projected End Date: {CompletionDate}</p><p style='padding:2em;border:1px solid #ededed'>{Description}</p></div>"
	};

	classrooms_popup_template = {
		title: "{Source_Space_Name}",
		content: "<div><p><span style='font-size:18px;'><span><strong>{AIS_Formatted_Name}</strong></span><strong>&nbsp;</strong></span><br><span style='font-size:12px;'><span>{BUILDING_NAME}</span>&nbsp;</span></p><p>    <a href='{Classroom_URL}'>View in the Office of the Registrar''s Classroom Directory</a></p><p><span style='font-size:12px;'>SlugSpace Id: <span>{SPACE_ID}</span>&nbsp;</span><br><span style='font-size:12px;'><span>{LEVEL_ID}&nbsp;</span>&nbsp;</span></p></div>"
	};

	computer_labs_popup_template = {
		title: "{Source_Space_Name}",
		content: "<div><p><span style='font-size:18px;'><span><strong>{AIS_Formatted_Name}</strong></span><strong>&nbsp;</strong></span><br><span style='font-size:12px;'><span>{BUILDING_NAME}</span>&nbsp;</span></p><p>    <a href='{Classroom_URL}'>View in the Office of the Registrar''s Classroom Directory</a></p><p><span style='font-size:12px;'>SlugSpace Id: <span>{SPACE_ID}</span>&nbsp;</span><br><span style='font-size:12px;'><span>{LEVEL_ID}&nbsp;</span>&nbsp;</span></p></div>"
	};
	
	   
    //FEATURE RENDERERS

	const ada_spaces_marker = {
		type: "picture-marker",  // Autocasts as new PictureMarkerSymbol()
		url: "https://img.icons8.com/?size=36&id=13900&format=png&color=000000", 
		width: "20px",
		height: "20px"
	};

	const evSymbol = {
		type:"picture-marker",
		url:"https://img.icons8.com/?size=36&id=lyvfiHt7ifrB&format=png",
		width:"32px",
		height:"32px"
	};

	const social_spaces_symbol = {
		type:"picture-marker",
		url:"https://img.icons8.com/?size=36&id=AXAzyxeWycrs&format=png&color=6301CB",
		height:"32px",
		width: "32px"
	};

	const classrooms_symbol = {
		type:"picture-marker",
		url:"https://img.icons8.com/?size=36&id=AXAzyxeWycrs&format=png&color=6301CB",
		height:"32px",
		width: "32px"
	};

	// 2. Create a simple renderer that overrides the default style with your icon
	const ada_spaces_renderer = {
		type: "simple",  // Autocasts as new SimpleRenderer()
		symbol: ada_spaces_marker
	};

	const evRenderer = {
		type:"simple",
		symbol: evSymbol
	};

	const social_spaces_renderer = {
		type:"simple",
		symbol: social_spaces_symbol
	};

	const classrooms_renderer = {
		type:"simple",
		symbol: classrooms_symbol
	};

    var defaultMarker = {
        type: "simple",
        symbol:{
            type: "simple-marker",
            size: "13px",
            color: [92,125,159,1.0],
            outline: {
                color: "white",
                width: 1
            }
        }
    };
    var pinkMarker = {
        type: "simple",
        symbol:{
            type: "simple-marker",
            size: "13px",
            color: [218,33,109, 1.0],
            outline: {
                color: "white",
                width: 1
            }
        }
    };
    var yellowMarker = {
        type: "simple",
        symbol:{
            type: "simple-marker",
            size: "13px",
            color: [255,191,0,1.0],
            outline: {
                color: "white",
                width: 1
            }
        }
    };
    var greenMarker = {
        type: "simple",
        symbol:{
            type: "simple-marker",
            size: "13px",
            color: "#93c02d",
            outline: {
                color: "white",
                width: 1
            }
        }
    };
    var lightBlueMarker = {
        type: "simple",
        symbol:{
            type: "simple-marker",
            size: "13px",
            color: [19, 165, 220, 1.0],
            outline: {
                color: "white",
                width: 1
            }
        }
    };
    
    
    //LABEL CLASSES
    var buildingsLabelClass = {
        symbol: {
            type: "text",
            color: [0,0,0,0.6],
            haloColor: [255,255,255, 0.7],
            haloSize: 4,
            font: {
                family: "Roboto",
                size: 9,
                style:"normal",
                weight: "normal"
            }
        },
        labelPlacement: "always-horizontal",
        labelExpressionInfo: {
            expression: "$feature.LABELNAME"
        }
    };
    var zonesLabelClass = {
        symbol: {
            type: "text",
            color: [0,0,0,1.0],
            haloColor: [255,255,255,0.6],
            haloSize: 10,
            font: {
                family: "Arial",
                size: 10,
                style:"normal",
                weight: "bold"
            }
        },
        labelPlacement: "always-horizontal",
        labelExpressionInfo: {
            expression: "$feature.Name"
        }
    };
    var parkingLabelClass = {
        symbol: {
            type: "text",
            color: [30,30,30],
            haloColor: [255,255,255],
            haloSize: 1.5,
            font: {
                family: "Roboto",
                size: 10,
                style: "normal",
                weight: "bold"
            }
        },
        labelPlacement: "always-horizontal",
        labelExpressionInfo: {
            expression: "'LOT# ' + $feature.LOT"
        }
    };
    var metroLabelClass = {
        symbol: {
            type: "text",
            color: [204,153,51],
            haloColor: [255,255,255],
            haloSize: 1.0,
            font: {
                family: "Arial Unicode MS",
                size: 10,
                style: "normal",
                weight: "bold"
            }
        },
        labelPlacement: "above-center",
        labelExpressionInfo: {
            expression: "$feature.NAME"
        }
    };
	var shuttleLabelClass = {
        symbol: {
            type: "text",
            color: [204,153,51],
            haloColor: [255,255,255],
            haloSize: 1.0,
            font: {
                family: "Arial Unicode MS",
                size: 10,
                style: "normal",
                weight: "bold"
            }
        },
        labelPlacement: "above-center",
        labelExpressionInfo: {
            expression: "$feature.NAME"
        }
    };
    var foodLabelClass = {
        symbol: {
            type: "text",
            color: [228,69,75],
            haloColor: [255,255,255],
            haloSize: 1.0,
            font: {
                family: "Arial Unicode MS",
                size: 10,
                style: "normal",
                weight: "bold"
            }
        },
        labelPlacement: "above-center",
        labelExpressionInfo: {
            expression: "$feature.Name"
        }
    };
	var studentLifeLabelClass = {
        symbol: {
            type: "text",
            color: [102,0,204],
            haloColor: [255,255,255],
            haloSize: 1.0,
            font: {
                family: "Arial Unicode MS",
                size: 10,
                style: "normal",
                weight: "bold"
            }
        },
        labelPlacement: "above-center",
        labelExpressionInfo: {
            expression: "$feature.RESOURCE"
        }
    };
	var libraryLabelClass = {
        symbol: {
            type: "text",
            color: [102,0,204],
            haloColor: [255,255,255],
            haloSize: 1.0,
            font: {
                family: "Arial Unicode MS",
                size: 10,
                style: "normal",
                weight: "bold"
            }
        },
        labelPlacement: "above-center",
        labelExpressionInfo: {
            expression: "$feature.Name"
        }
    };
	var recLabelClass = {
        symbol: {
            type: "text",
            color: [78,152,34],
            haloColor: [255,255,255],
            haloSize: 1.0,
            font: {
                family: "Arial Unicode MS",
                size: 10,
                style: "normal",
                weight: "bold"
            }
        },
        labelPlacement: "above-center",
        labelExpressionInfo: {
            expression: "$feature.Name"
        }
    };
    
	
	
    ///////    BASEMAPS     \\\\\\\
    custombasemap = new Basemap({
    	//baseLayers: [vtpk_lyr],
    	title: "No Basemap",
    	id: "No Basemap", 
		thumbnailUrl:"/images/ucsc-basemap.PNG"
    });
	
	carto = new WebMap({
        portalItem: {
		  	/*id:"33ea4550c8144e66847d902e4766c2f7"*/
			id:"63dc1cef50884f0a841129c198823ecb"
        }
    });
	carto.when(function(carto) {
        carto.addMany(everyLayer)
    })
	
  	satellite = new WebMap({
        portalItem: {
            id:"515d7e26cfb64c42824a97a46ce439ca"
        }
    });
	satellite.when(function(satellite) {
        satellite.addMany(everyLayer)
    })
	
	hybrid = new WebMap({
        portalItem: {
			/*id:"62c4794e40e14c94a4bf3a7258f40878"*/
			id:"18080bba8698419189787f091f43a2dc"
        }
    });
	hybrid.when(function(hybrid) {
        hybrid.addMany(everyLayer)
    })
   		
    /////////////    MAP VIEW    \\\\\\\\\\\\\
	view = new MapView({
        container: "viewDiv",
        map: carto,
        zoom: 14,
        center: [-122.061864, 37.000111],
		layerViews:everyLayer,
		highlightOptions:{
			color:"#E5D99F",
			haloOpacity:1,
			fillOpacity:0			
		},
		popup:{
			defaultPopupTemplateEnabled: true,
            highlightEnabled: true,
            dockEnabled: true,
            dockOptions:{
				buttonEnabled: true,
                position: "top-left",
				breakpoint:false
            }
        }
    })
	
	
	

	//LOAD ALL MAP LAYERS
	var handle = view.map.watch("basemap.title", function (newValue, oldValue, property, object) {
		if (newValue == "Imagery") {
			view.map.layers.items[0].visible = false;
			console.log("IMAGERY")
		} else {
			view.map.layers.items[0].visible = true;
		}
		//console.log("New value: ", newValue, // The new value of the property
		//	"<br>Old value: ", oldValue, // The previous value of the changed property
		//	"<br>Watched property: ", property, // In this example this value will always be //"basemap.title"
		//	"<br>Watched object: ", object); // In this example this value will always be the map object
	});
	
	buildings_lyr = new FeatureLayer({
        portalItem:{
            id:"444f951ecbc1471186c0b069448d39fe"
        },
		outFields:["*"],
        definitionExpression: "HIDE not in (1,-1)",
        visible: true,
	  	renderer: {
			type: "simple",  // autocasts as new SimpleRenderer()
			symbol: {
			  type: "simple-fill",  // autocasts as new SimpleMarkerSymbol()
			  color: [255,255,255,0.1],
			  outline: {  // autocasts as new SimpleLineSymbol()
				width: 0.5,
				color: [0,0,0,0.1]
			  }
			}
		  },
        labelingInfo: [buildingsLabelClass],
    })
	buildings_lyr.labelsVisible = false;	
    
	colleges_lyr = new FeatureLayer({
        portalItem:{
            id:"de8c23622c384eb6968a7e77d6ba68d9"
        },
        visible: false,
        labelingInfo:[zonesLabelClass]
    })
    zones_lyr = new FeatureLayer({
        portalItem:{
            id: "b32de48939334c9eb0a02aac90ef0fc4"
        },
        visible: false
    })
    parking_lyr = new FeatureLayer({
        portalItem:{
			id:"01ed9d62518e41dcbef07bfd6b989d85"
        },
        visible: false,
		opacity:0.3,
        labelingInfo:[parkingLabelClass],
		labelsVisible: false
    })
    poi_lyr = new FeatureLayer({
        portalItem:{
            id:"b255a3ac03bf4bda812305f105e6b65c"
        },
        visible: false,
        labelingInfo:[recLabelClass]
    })
    rec_lyr = new FeatureLayer({
        portalItem:{
            id:"30ba437201bd4a16b90ca8b34ea65a4a"
        },
        visible: false,
        labelingInfo:[recLabelClass]
    })
    libraries_lyr = new FeatureLayer({
        portalItem:{
            id:"b82d703a18bc469392089b91b413a5f5"
        },
        visible: false,
        labelingInfo:[libraryLabelClass]
    })
    cafes_lyr = new FeatureLayer({
        portalItem:{
            id: "02955b4e54374e619acfe592edb4a2f1"
        },
        layerId:1,
        visible: false,
        labelingInfo:[foodLabelClass],
		definitionExpression: "OBJECTID <> 7"
    })
    dining_halls_lyr = new FeatureLayer({
        portalItem:{
            id: "02955b4e54374e619acfe592edb4a2f1"
        },
        layerId:2,
        visible: false,
        labelingInfo:[foodLabelClass]
    })
    perks_lyr = new FeatureLayer({
        portalItem:{
            id: "02955b4e54374e619acfe592edb4a2f1"
        },
        layerId:3,
        visible: false,
        labelingInfo:[foodLabelClass]
    })
    food_trucks_lyr = new FeatureLayer({
        portalItem:{
            id: "02955b4e54374e619acfe592edb4a2f1"
        },
        layerId:4,
        visible: false,
        labelingInfo:[foodLabelClass]
    })
    ada_spaces_lyr = new FeatureLayer({
        portalItem:{
            id: "7a460dd1f37f470ea145ad321e630957"
			//id:"a2144b7765e14fcaba5e1c80e8688fd9"
			
        },
		renderer: ada_spaces_renderer,
        visible: false
    })
    bike_repair_lyr = new FeatureLayer({
        portalItem:{
            id: "1a518677568d424499f17e545aecdd62"
        },
        visible: false
    })
    shuttles_lyr = new FeatureLayer({
        portalItem:{
            id: "9684474d787e4b45b08d9bba098cf7c3"
        },
        visible: false,
        labelingInfo:[shuttleLabelClass],
        definitionExpression: "STOPTYPE = 'Campus Shuttle'"
    })
    metro_bus_lyr = new FeatureLayer({
        portalItem:{
            id: "9684474d787e4b45b08d9bba098cf7c3"
        },
        visible: false,
        labelingInfo:[metroLabelClass],
        definitionExpression: "STOPTYPE = 'Santa Cruz Metro'"
    })
    gardens_lyr = new FeatureLayer({
        portalItem:{
            id: "2ccfa63e4d764460adcb1f4ea2aff61c"
        },
        visible: false,
        labelingInfo:[recLabelClass]
    })
    genderinclusive_lyr = new FeatureLayer({
        portalItem:{
            id: "914973a703f743d5b73eb99a2835ecf4"
        },
        visible: false
    })
	lactation_lyr = new FeatureLayer({
        portalItem:{
            //id: "38160cfa13ca4f83b555af4bb72e1205"
			id:"ba2a80f2ee6046c98b2371d4bc3f3d1c"
        },
        visible: false
		//labelsVisible: true,
		//definitionExpression: "ADVERTISE = 'True'"
    })
    emergency_phones_lyr = new FeatureLayer({
        portalItem:{
            id: "c67599ead669443dbbb3a5eaa0e376de"
        },
        visible: false
    })
	recycling_lyr = new FeatureLayer({
        portalItem:{
            id: "da35d5945eca45f69a61fef3f4decf40"
        },
        visible: false
    })
    bus_route_lyr = new FeatureLayer({
        portalItem:{
            id: "2280263859654b5e9902a17dc9a195f0"
        },
        visible: false,
    })
	
	labels_lyr = new FeatureLayer({
        portalItem:{
            id: "a3bb6a92e1ff46ac82beea01c05f9673"
        },
        visible: false,
        labelingInfo:[foodLabelClass],
        definitionExpression: "CampusZoneType in ('Primary', 'Secondary')"
    })
	support_lyr = new FeatureLayer({
        portalItem:{
            id: "d26202fa686645cb8a076f8c308436a4"
        },
        visible: false,
        labelingInfo:[studentLifeLabelClass]
    })
	
	construction_impacts_lyr = new FeatureLayer({
        portalItem:{
            id: "be114a225f1e4b56b106963ed48bc470"
        },
        visible: false,
		popupTemplate: constructionpopuptemplate
    })
	
	pdf_extents_lyr = new FeatureLayer({
        portalItem:{
            id: "3490e2f14a464754ab1097f9b21e6926"
        },
        visible: false
    })
	
	bikeshare_lyr = new FeatureLayer({
		portalItem:{
			id:"73416e80912c4541b83268040c98cd42"
		},
		visible: false
	})

	ev_charging_lyr = new FeatureLayer({
		portalItem:{
			id:"421511c9342249b7a632ce4e71beacca"
		},
		renderer:evRenderer,
		visible:false
	})

	social_spaces_lyr = new FeatureLayer({
		portalItem:{
			id:"52fcb8304a7f41e08caf287b87a4cedb"
		},
		renderer: social_spaces_renderer,
		visible: false
	})

	classrooms_lyr = new FeatureLayer({
		portalItem:{
			id:"63f79d4de98f4b0aa399a8e595506828"
		},
		renderer: classrooms_renderer,
		visible: false
	})

	computer_labs_lyr = new FeatureLayer({
		portalItem:{
			id:"e96998288e4740d2ad8b41b27bbb188b"
		},
		renderer: classrooms_renderer,
		visible: false
	})

    //Layer Groups  
  	foods = [cafes_lyr, perks_lyr, dining_halls_lyr, food_trucks_lyr]
  	transportations = [ev_charging_lyr, ada_spaces_lyr, shuttles_lyr, metro_bus_lyr, parking_lyr, bikeshare_lyr, bike_repair_lyr]
  	student_life = [computer_labs_lyr, classrooms_lyr, social_spaces_lyr, colleges_lyr, libraries_lyr, support_lyr]
  	facilities = [construction_impacts_lyr, emergency_phones_lyr, genderinclusive_lyr, lactation_lyr, recycling_lyr, pdf_extents_lyr]
  	recreations = [rec_lyr, gardens_lyr, poi_lyr]
	buildings = [buildings_lyr]
  	allLayers = [foods, transportations, student_life, facilities, recreations, buildings] 
  	
	everyLayer = [ buildings_lyr, parking_lyr,  ada_spaces_lyr, ev_charging_lyr, bus_route_lyr, zones_lyr, libraries_lyr, support_lyr, shuttles_lyr, metro_bus_lyr, cafes_lyr, perks_lyr, food_trucks_lyr, bike_repair_lyr, dining_halls_lyr, bikeshare_lyr, bike_repair_lyr, genderinclusive_lyr, emergency_phones_lyr, lactation_lyr, recycling_lyr, gardens_lyr, poi_lyr, rec_lyr, colleges_lyr, labels_lyr, support_lyr, construction_impacts_lyr, pdf_extents_lyr, social_spaces_lyr, classrooms_lyr, computer_labs_lyr]
	
	
	
	////////////     WIDGETS      \\\\\\\\\\\\\	
    
	/*
	let legend = new Legend({
	  view: view,
	  layerInfos: [{
		  layer: buildings_lyr,
		  title: "Campus Facilities"
	  }]
	});
	*/
	
	//This works. but need to dial in the functionality. e.g. if basemap != Light Gray then turn off the tile layer, click here to select basemap, which basemaps are shown?
	var basemapGallery = new BasemapGallery({
	  view: view,
	  source: [Basemap.fromId("satellite"), Basemap.fromId("gray-vector"), custombasemap],
	  expanded: false
	  //position: "bottom-right",
	  //container: "side-bar"
	});
	
	var bmExpand = new Expand({
		view: view,
		expandTooltip:"Change the Basemap",
		content: basemapGallery,
		expanded: false
	})
	
	var bookmarks = new Bookmarks({
		view: view
	});

	var bkExpand = new Expand({
		view: view,
		expandTooltip:"Pan to Additional Sites",
		content: bookmarks,
		expanded: false
	})
	
	view.ui.remove("attribution");
    
	view.ui.move("zoom", "bottom-right")

    homeBtn = new Home({
        view: view
    })
    view.ui.add(homeBtn, "top-right")
    
    var locateBtn = new Locate({
        view: view
      });

    view.ui.add(locateBtn, {position: "top-right"});
	
	view.ui.add(bmExpand, "top-right");
	
	view.ui.add(bkExpand, "top-right");
    
	view.ui.add("map-options-footer", "top-right")
    
	//view.ui.add(legend, "bottom-right");
	
	searchWidget = new Search({
        view: view,
		popupEnabled: true,
		container: "map-options",
        maxSuggestions: 20,
		allPlaceholder: "What are you searching for? ... ",
        sources: [
			{featureLayer: {
				url: "https://services1.arcgis.com/stBH6xTKFN83oDku/arcgis/rest/services/GA_Classroom_Points_PPDO/FeatureServer/0"},
			searchFields: ["AIS_Formatted_Name"],
			suggestionTemplate: "{AIS_Formatted_Name}",
			displayField: "AIS_Formatted_Name",
			exactMatch: false,
			outFields: ["*"],
			name: "General Assignment Classrooms",
			placeholder: "Enter the AIS classroom name ...",
			popuptemplate: classrooms_popup_template
			},
			{featureLayer: {
				url: "https://services1.arcgis.com/stBH6xTKFN83oDku/arcgis/rest/services/UCSC_Computer_Labs_(public)/FeatureServer/0"},
			searchFields: ["AIS_Formatted_Name"],
			suggestionTemplate: "{AIS_Formatted_Name}",
			displayField: "AIS_Formatted_Name",
			exactMatch: false,
			outFields: ["*"],
			name: "Computer Labs",
			placeholder: "Enter the AIS Computer Lab name ...",
			popuptemplate: computer_labs_popup_template
			},
			{featureLayer: {
				url: "https://services3.arcgis.com/21H3muniXm83m5hZ/arcgis/rest/services/Student_Support/FeatureServer/0"},
			searchFields: ["RESOURCE"],
			suggestionTemplate: "{RESOURCE}",
			displayField: "RESOURCE",
			exactMatch: false,
			outFields: ["*"],
			name: "Student Support Programs",
			placeholder: "Which student support program are you searching for?"
			},
			{featureLayer: {
				url: "https://services3.arcgis.com/21H3muniXm83m5hZ/arcgis/rest/services/colleges/FeatureServer/0"},
			searchFields: ["NAME"],
			displayField: "NAME",
			exactMatch: false,
			outFields: ["*"],
			name: "Campus Colleges",
			placeholder: "Which campus college are you searching for?",
			},
			{featureLayer: {
				url: "https://services3.arcgis.com/21H3muniXm83m5hZ/arcgis/rest/services/facilities_public/FeatureServer/0"},
			searchFields: ["ASSETNUM", "BUILDINGNAME", "ALIAS", "LABELNAME", "DEPARTMENTS"],
			displayField: "BUILDINGNAME",
			exactMatch: false,
			outFields: ["*"],
			name: "Buildings",
			popupTemplate: ptemplate,
			placeholder: "Which building or department are you searching for?",
			},
			{featureLayer: {
				url: "https://services3.arcgis.com/21H3muniXm83m5hZ/arcgis/rest/services/Parking_Lots/FeatureServer/0"},
			searchFields: ["NUM", "Permit_Type"],
			suggestionTemplate: "Parking Lot {NUM} for {NAME}",
			displayField: "NUM",
			exactMatch: false,
			outFields: ["NAME", "NUM","Location","Permit_Type","Handicapped","Meters","Comments", "Paystations", "Paystation_Limit","Meter_Limit","Permit_Days","Permit_Period"],
			name: "Parking Lots",
			placeholder: "Which parking lot are you searching for?"
			},
			{featureLayer: {
				url: "https://services3.arcgis.com/21H3muniXm83m5hZ/arcgis/rest/services/BusStops/FeatureServer/0"},
			searchFields: ["NAME", "STOPTYPE", "label_name"],
			displayField: "label_name",
			exactMatch: false,
			outFields: ["label_name", "STOPTYPE"],
			name: "BusStops",
			placeholder: "Which transit stop are you searching for?"
			},
			{featureLayer: {
				url: "https://services3.arcgis.com/21H3muniXm83m5hZ/arcgis/rest/services/Dining/FeatureServer/1"},
			searchFields: ["Name"],
			displayField: "Name",
			exactMatch: false,
			outFields: ["Name"],
			name: "Cafes and Restaurants",
			placeholder: "Which restaurant are you searching for?",
			},
			{featureLayer: {
				url: "https://services3.arcgis.com/21H3muniXm83m5hZ/arcgis/rest/services/Dining/FeatureServer/2"},
			searchFields: ["Name"],
			displayField: "Name",
			exactMatch: false,
			outFields: ["Name"],
			name: "Dining Halls",
			placeholder: "Which dining hall are you searching for?",
			},
			{featureLayer: {
				url: "https://services3.arcgis.com/21H3muniXm83m5hZ/arcgis/rest/services/Dining/FeatureServer/3"},
			searchFields: ["Name"],
			displayField: "Name",
			exactMatch: false,
			outFields: ["Name"],
			name: "Perk Coffee Houses",
			placeholder: "Which perk location are you searching for?",
			},
			{featureLayer: {
				url: "https://services3.arcgis.com/21H3muniXm83m5hZ/arcgis/rest/services/Dining/FeatureServer/4"},
			searchFields: ["Name"],
			displayField: "Name",
			exactMatch: false,
			outFields: ["Name"],
			name: "Food Trucks",
			placeholder: "Which food truck location are you searching for?",
			}        
		]
    });
    searchWidget.includeDefaultSources = false //remove ArcGIS World Geocoding Service
	
	searchWidget.on("select-result", function(event){
	  //searchWidget.clear();
	  //buildings_lyr.labelsVisible = true
	  view.zoom = 19
	  var viewD = document.getElementById('viewDiv');
	  var mobile_menu = document.getElementById('mobile-menu');
	  var menu_icon = document.getElementById('menu-icon');
	  var close_menu_icon = document.getElementById('close-menu-icon');
	  if (viewD.style.display == 'none'){
		viewD.style.display = 'flex'
		mobile_menu.style.display = 'none'
		menu_icon.style.display = 'flex'
		close_menu_icon.style.display = 'none'
	  }
	});
    //view.ui.add(searchWidget, {position: "top-right"});
	
	
	
	//---- FUNCTIONS --
	
	//All the logic for detecting mouse position and changing cursor to pointer on feature hover (only works for buildings and parking lots currently)
	function changeCursor(response){
		if (response.results.length > 0 && (response.results[0].graphic.layer.title == 'facilities_public' || response.results[0].graphic.layer.title == 'Parking Lots')){
			document.getElementById("viewDiv").style.cursor = "pointer";
		} else {
			document.getElementById("viewDiv").style.cursor = "default";
		}
	}
	function addHighlight(response) {
		if (highlight){
			highlight.remove()
		}
		var graphic = response.results.filter(function (result) {
			return result.graphic.layer === buildings_lyr;
		})[0].graphic;
		
		
		view.whenLayerView(graphic.layer).then(function (layerView) {
			highlight = layerView.highlight(graphic);
		});
	}
	
	var highlight;
	view.on("pointer-move", function (evt) {
		var screenPoint = {
			x: evt.x,
			y: evt.y
		};
		
		view.hitTest(screenPoint)
			.then(function (response) {
				if (response.results.length > 0) {
					changeCursor(response);
					addHighlight(response);
				} else {
					changeCursor(response);
					highlight.remove();
				}
		});
		
		monitorClearAll();
	
	});

	function allowUrlParamsForVisibility() {
		if (Object.hasOwn(params.query, 'visibleLayers')) {
			var visible_layers = params.query.visibleLayers.split("|")
			console.log(visible_layers)

			// Find all label elements on the page
			var label_containers = document.getElementsByClassName('container');

			visible_layers.forEach(visible_layer => {
				Array.from(label_containers).forEach(label => {
					//console.log(label.textContent.trim())
					// Check if the label contains your exact text
					if (label.textContent.trim() === visible_layer) {
						// Get the element immediately following the label
						console.log(label.textContent.trim())
						const targetInput = label.querySelector("input");
						console.log(targetInput)

						// Verify the next element exists and is an input, then click it
						if (targetInput && targetInput.tagName === 'INPUT') {
							targetInput.click();
						}
					}
				});
			});
		}
	}

	//URL params for buildings
	view.when(function(){
		console.log("adding layers...")
		//hybrid.addMany(everyLayer)
		console.log("parsing URL for params...")
        u = document.URL
        params = urlUtils.urlToObject(u);
		
		//allowUrlParamsForVisibility();

		if (Object.hasOwn(params.query, 'building')) {
			console.log(params.query.building)
			query = new Query();
			query.where = "ASSETNUM = '" + params.query.building + "'";
			query.returnGeometry = true;
			query.outFields = ["*"]; 
			console.log(query.where)
			buildings_lyr.queryExtent(query).then((results) => {
				setTimeout(function(){
					view.goTo(results.extent).then(() => {
						var newZoom = view.zoom - 2.5
						view.zoom = newZoom
						buildings_lyr.labelsVisible = true
					})
				}, 2000);
			});


			buildings_lyr.queryFeatures(query).then((results) => {
				if (results.features.length > 0) {
				const feature = results.features[0];

				// 5. Programmatically trigger the click/selection
				view.popup.open({
					features: [feature],
					fetchFeatures: true,
					layer: buildings_lyr
				});
				}
			});
		} else {
			console.log("No building param found in URL")
		}        
		//view.popup.dockEnabled = true
		//view.popup.dockOptions.position = "bottom-left"
    });
	
	//toggle menu icon and close icon on mobile
	var click = calcite.click();
	var menu_icon_node = document.getElementById('menu-btn');
	function toggleMobileMenu (event) {
	  var viewD = document.getElementById('viewDiv');
	  var mobile_menu = document.getElementById('mobile-menu');
	  var menu_icon = document.getElementById('menu-btn');
	  var close_menu_icon = document.getElementById('close-menu-btn');
	  
	  if (viewD.style.display == 'none'){
		viewD.style.display = 'flex'
		mobile_menu.style.display = 'none'
		menu_icon.style.display = 'flex'
		close_menu_icon.style.display = 'none'
	  } else {
		viewD.style.display = 'none'
		mobile_menu.style.display = 'flex'
		menu_icon.style.display = 'none'
		close_menu_icon.style.display = 'flex'  
	  }
	};
	var close_menu_icon_node = document.getElementById('close-menu-btn');
	calcite.addEvent(menu_icon_node, click, toggleMobileMenu);
	calcite.addEvent(close_menu_icon_node, click, toggleMobileMenu);
	
	//toggle Building Labels on click of radio button
	//var labels_icon_node = document.getElementById('labels-icon');
	function toggleBuildingLabels (event) {
	  if (buildings_lyr.labelsVisible == false){
		  labels_icon_node.style.backgroundColor = '#01589d'
	  	  buildings_lyr.labelsVisible = true
	  } else {
		  labels_icon_node.style.backgroundColor = 'rgba(0,0,0,0.2)'
	  	  buildings_lyr.labelsVisible = false
	  }
	};
	//calcite.addEvent(labels_icon_node, click, toggleBuildingLabels);
	
	//toggle basemaps on click of the button
	var basemap_icon_node = document.getElementById('basemaps-icon');
	function toggleBasemap (event) {
	  var basemap_text = document.getElementById('basemaps-icon');
	  if (view.map == carto) {
		  switchBasemap(hybrid)
		  basemap_text.childNodes[2].textContent = "Cartographic"
	  } else {
		  switchBasemap(carto)
		  basemap_text.childNodes[2].textContent = "Hybrid"
	  }		
	};
	calcite.addEvent(basemap_icon_node, click, toggleBasemap);
	
	//Adjust zoom property of the view depending on Mobile or Desktop
	function setZoom(){
		if (window.innerWidth < 480) {
			view.zoom = 14
			
			view.ui.remove(searchWidget)
			
			searchWidget2 = new Search({
				view: view,
				maxSuggestions: 35,
				container: "mobile-search-bar",
				allPlaceholder: " What are you searching for? ...",
				sources: [
					{featureLayer: {
						url: "https://services1.arcgis.com/stBH6xTKFN83oDku/arcgis/rest/services/GA_Classroom_Points_PPDO/FeatureServer/0"},
					searchFields: ["AIS_Formatted_Name"],
					suggestionTemplate: "{AIS_Formatted_Name}",
					displayField: "AIS_Formatted_Name",
					exactMatch: false,
					outFields: ["*"],
					name: "General Assignment Classrooms",
					placeholder: "Enter the AIS classroom name ...",
					popuptemplate: classrooms_popup_template
					},
					{featureLayer: {
						url: "https://services1.arcgis.com/stBH6xTKFN83oDku/arcgis/rest/services/UCSC_Computer_Labs_(public)/FeatureServer/0"},
					searchFields: ["AIS_Formatted_Name"],
					suggestionTemplate: "{AIS_Formatted_Name}",
					displayField: "AIS_Formatted_Name",
					exactMatch: false,
					outFields: ["*"],
					name: "Computer Labs",
					placeholder: "Enter the AIS Computer Lab name ...",
					popuptemplate: computer_labs_popup_template
					},
					{featureLayer: {
						url: "https://services3.arcgis.com/21H3muniXm83m5hZ/arcgis/rest/services/Student_Support/FeatureServer/0"},
					searchFields: ["RESOURCE"],
					suggestionTemplate: "{RESOURCE}",
					displayField: "RESOURCE",
					exactMatch: false,
					outFields: ["*"],
					name: "Student Support Programs",
					placeholder: "Which student support program are you searching for?"
					},
					{featureLayer: {
						url: "https://services3.arcgis.com/21H3muniXm83m5hZ/arcgis/rest/services/colleges/FeatureServer/0"},
					searchFields: ["NAME"],
					displayField: "NAME",
					exactMatch: false,
					outFields: ["*"],
					name: "Campus Colleges",
					placeholder: "Which campus college are you searching for?",
					},
					{featureLayer: {
						url: "https://services3.arcgis.com/21H3muniXm83m5hZ/arcgis/rest/services/ActiveConstruction/FeatureServer/0"},
					searchFields: ["NAME"],
					displayField: "NAME",
					exactMatch: false,
					outFields: ["NAME"],
					name: "Campus Zones",
					placeholder: "Which campus area are you searching for?",
					},
					{featureLayer: {
						url: "https://services3.arcgis.com/21H3muniXm83m5hZ/arcgis/rest/services/facilities_public/FeatureServer/0"},
					searchFields: ["ASSETNUM", "BUILDINGNAME", "ALIAS", "LABELNAME", "DEPARTMENTS"],
					displayField: "BUILDINGNAME",
					exactMatch: false,
					outFields: ["*"],
					name: "Buildings",
					popupTemplate: ptemplate,
					placeholder: "Which building or department are you searching for?",
					},
					{featureLayer: {
						url: "https://services3.arcgis.com/21H3muniXm83m5hZ/arcgis/rest/services/Parking_Lots/FeatureServer/0"},
					searchFields: ["NUM", "Permit_Type"],
					suggestionTemplate: "Parking Lot {NUM} for {NAME}",
					displayField: "NUM",
					exactMatch: false,
					outFields: ["NAME", "NUM","Location","Permit_Type","Handicapped","Meters","Comments", "Paystations", "Paystation_Limit","Meter_Limit","Permit_Days","Permit_Period"],
					name: "Parking Lots",
					placeholder: "Which parking lot are you searching for?"
					},
					{featureLayer: {
						url: "https://services3.arcgis.com/21H3muniXm83m5hZ/arcgis/rest/services/BusStops/FeatureServer/0"},
					searchFields: ["NAME", "STOPTYPE", "label_name"],
					displayField: "label_name",
					exactMatch: false,
					outFields: ["label_name", "STOPTYPE"],
					name: "BusStops",
					placeholder: "Which transit stop are you searching for?"
					},
					{featureLayer: {
						url: "https://services3.arcgis.com/21H3muniXm83m5hZ/arcgis/rest/services/Dining/FeatureServer/1"},
					searchFields: ["Name"],
					displayField: "Name",
					exactMatch: false,
					outFields: ["Name"],
					name: "Cafes and Restaurants",
					placeholder: "Which restaurant are you searching for?",
					},
					{featureLayer: {
						url: "https://services3.arcgis.com/21H3muniXm83m5hZ/arcgis/rest/services/Dining/FeatureServer/2"},
					searchFields: ["Name"],
					displayField: "Name",
					exactMatch: false,
					outFields: ["Name"],
					name: "Dining Halls",
					placeholder: "Which dining hall are you searching for?",
					},
					{featureLayer: {
						url: "https://services3.arcgis.com/21H3muniXm83m5hZ/arcgis/rest/services/Dining/FeatureServer/3"},
					searchFields: ["Name"],
					displayField: "Name",
					exactMatch: false,
					outFields: ["Name"],
					name: "Perk Coffee Houses",
					placeholder: "Which perk location are you searching for?",
					},
					{featureLayer: {
						url: "https://services3.arcgis.com/21H3muniXm83m5hZ/arcgis/rest/services/Dining/FeatureServer/4"},
					searchFields: ["Name"],
					displayField: "Name",
					exactMatch: false,
					outFields: ["Name"],
					name: "Food Trucks",
					placeholder: "Which food truck location are you searching for?",
					}        
				]
			});
			searchWidget2.includeDefaultSources = false //remove ArcGIS World Geocoding Service
			searchWidget2.on("select-result", function(event){
			  //searchWidget2.clear();
			  //buildings_lyr.labelsVisible = true
			  view.zoom = 19
			  var viewD = document.getElementById('viewDiv');
			  var mobile_menu = document.getElementById('mobile-menu');
			  var menu_icon = document.getElementById('menu-icon');
			  var close_menu_icon = document.getElementById('close-menu-icon');
			  if (viewD.style.display == 'none'){
				viewD.style.display = 'flex'
				mobile_menu.style.display = 'none'
				menu_icon.style.display = 'flex'
				close_menu_icon.style.display = 'none'
			  }
			});
			view.popup.dockOptions.position = "bottom-center"
		}
	}
	
	//Loading spinner
	function loader() {
		view.when(function() {
			setTimeout(function() {
				var loadingIcon = document.querySelector(".loading")
				loadingIcon.classList.add("hidden")
			}, 2000)
		})
	}

	//All the logic for 'Clear All' functionalty
	visLayers = everyLayer.slice(1)
	clearbutton = document.getElementById("clear-layers-btn")
	var setVisibilities = function(){
		let visibilities = visLayers.map(lyr => lyr.visible)
		return visibilities
	}
	function allFalse(arr) {
		if (arr.includes(true)) {
			return false
		} else {
			return true
		}
	}
	function monitorClearAll() {
		visibilities = setVisibilities()
	
		if (allFalse(visibilities)) {
			clearbutton.style.display = "none" 
		} else {
			clearbutton.style.display = "flex"
		}
	}


	//clearbutton = document.getElementById("clear-layers-btn")
	//clearbutton.addEventListener("click", );
	
	var clear_all_node = document.getElementById("clear-layers-btn");
	function clearAll() {
		console.log("turning layers off...")

		//everyLayer.forEach(layer => {
			// Only update layers that are currently visible
			//if (layer.visible) {
			//	layer.visible = false;
			//	console.log(layer.title + ": Off");
			//}
		//});

		//arr.forEach(function(lyr){
		//	lyr.visible = false	
		//})
		//console.log("done.")
		
		console.log("unchecking all boxes...")
		var boxes = document.querySelectorAll(".container input[type='checkbox']:checked")
		boxes.forEach((element) => {
			element.click();
		});
		clear_all_node.style.display = 'none'
		console.log("done.")
		
		/*var checked = document.querySelectorAll(".icon-ui-checkbox-checked")
		checked.forEach(function(element){
			element.setAttribute('class', 'icon-ui-checkbox-unchecked') 
		})*/
	};
	calcite.addEvent(clear_all_node, click, clearAll);
	

	var building_labels_node = document.getElementById("labels-btn");
	function toggleBuildingLabels() {
		if (buildings_lyr.labelsVisible == true) {
			buildings_lyr.labelsVisible = false;
		 } else {
			buildings_lyr.labelsVisible = true;
		 } 
	}
	calcite.addEvent(building_labels_node, click, toggleBuildingLabels);
  
    // Can probably delete the function below
    //***
  
	//Building Labels Toggle Watcher
	function watchLayerVisibility() {
		ON = document.getElementById("On")
		OFF = document.getElementById("Off")
		MOBILE = document.getElementById("labels-icon")
		
		cafes_lyr.watch('visible', function(newValue, oldValue, property, object) {
			if (newValue == true) {
				//ON.checked = true
				//OFF.checked = false
				//MOBILE.style.backgroundColor = '#01589d'
				//cafes_lyr.visible = true
			} else {
				cafes_lyr.visible = false
				//ON.checked = false
				//OFF.checked = true
				//MOBILE.style.backgroundColor = 'rgba(0,0,0,0.2)'
			}
		})  
	}
	
	view.on("click", function(event){
			view.popup.open({
	   			collapsed:true
	  		});
	});
	
	function getBuildingList() {
		var bldg_query = buildings_lyr.createQuery();
		bldg_query.returnGeometry = true;
		bldg_query.outSpatialReference = { wkid: 4326 };
		buildings_lyr.queryFeatures(bldg_query).then(function (results) {
			bldg_list = results.features
			bldg_list.forEach(function (bldg) {
				createFacilityCard(bldg);
			})
		});
	}
	

	
	function makeBldgCard(bldg){
		var name = bldg.attributes["BUILDINGNAME"]
		var caan = bldg.attributes["ASSETNUM"]
		var depts = bldg.attributes["DEPARTMENTS"]
		var address = bldg.attributes["ADDRESS"]
		var building_url = bldg.attributes["BUILDINGURL"]
		var alias = bldg.attributes["ALIAS"]
		//console.log(name)
		//console.log(caan)
		//console.log(depts)
		//console.log(alias)
		//var all_attributes = [name, caan, depts]

		var d = document.createElement("div")
		d.className = "bldg"

		var bldglink = document.createElement("a")
		bldglink.href = building_url
		var nametag = document.createElement("p")
		nametag.className = "nametag"
		nametag.textContent = name + " (" + caan + ")"
		bldglink.appendChild(nametag)
		d.appendChild(bldglink)

		var addresstag = document.createElement("p")
		addresstag.textContent = "ADDRESS: " + address
		d.appendChild(addresstag)
		
		var aliastag = document.createElement("p")
		aliastag.textContent = "ALIAS: " + alias
		if (alias) {
			d.appendChild(aliastag);
		};

		var depts_list = document.createElement("p")
		depts_list.className = "depts"
		depts_list.textContent = "DEPARTMENTS: " + depts
		d.appendChild(depts_list)

		//for (i = 1; i < all_attributes.length-1; i++){
		//	var p = document.createElement("p")
		//	p.textContent = all_attributes[i]
		//	d.appendChild(p)
		//}


		bldg_list_div.appendChild(d)

		return d
	}

	function createFacilityCard(facility) {
		// 1. Handle optional aliases gracefully
		const aliasHTML = facility.attributes["ALIAS"]
			? `<br><em>Also known as: ` + facility.attributes["ALIAS"] + `</em>`
			: '';

		// 2. Generate directions URL (assuming you have X/Y or Lat/Lng coords)
		// Or replace with your custom directions link logic
		const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=` + facility.geometry.centroid.y + `,` + facility.geometry.centroid.x
		//const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=`

		// 3. Return the minimal HTML template literal
		var htmltemplate = `
			<div class="facility-card">
			<div>
				<h2 class="fac-title">` + facility.attributes["BUILDINGNAME"] + `</h2>
				<p class="fac-meta">
				CAAN: ` + facility.attributes["ASSETNUM"] + 
				aliasHTML +
				`</p>
			</div>

			<div>
				<div class="fac-section-title">Location</div>
				<p class="fac-meta" style="font-size: 1.1rem; color: #333;">` + facility.attributes["ADDRESS"] + `</p>
			</div>

			<div>
				<div class="fac-section-title">Occupying Departments</div>
				<div class="fac-departments">` + facility.attributes["DEPARTMENTS"] + `</div>
			</div>
			
			<a href="` + directionsUrl + `" target="_blank" class="fac-directions-btn">Get Directions</a>

			</div>
		`;

		bldg_list_div.innerHTML += htmltemplate
	}
	
	
	var  bldg_list_div = document.getElementById("bldg-list")
	
	//FUNCTIONS TO RUN
	loader();
	setZoom();
	//setBasemap();
	getBuildingList();
  	setBuildingLabels();
	watchLayerVisibility();
	clickBuildingFromLookupTool();
	//indicateAll();
	//watchBuildingLabels();
	//expandableMenus();
	//eyeballVis();
	//indicateVisibility();
    //toggleVisibility();
    //toggleMenu();
    //showLegend();
	
});
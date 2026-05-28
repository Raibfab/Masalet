ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:25830").setExtent([704685.667850, 4342883.061770, 721616.680310, 4355746.019680]);
var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_OSMSatellite_1 = new ol.layer.Tile({
            'title': 'OSM Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://www.google.cn/maps/vt?lyrs=s@189&gl=cn&x={x}&y={y}&z={z}'
            })
        });
var format_Hidrants_2 = new ol.format.GeoJSON();
var features_Hidrants_2 = format_Hidrants_2.readFeatures(json_Hidrants_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:25830'});
var jsonSource_Hidrants_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Hidrants_2.addFeatures(features_Hidrants_2);
cluster_Hidrants_2 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_Hidrants_2
});
var lyr_Hidrants_2 = new ol.layer.Vector({
                declutter: false,
                source:cluster_Hidrants_2, 
                style: style_Hidrants_2,
                popuplayertitle: 'Hidrants',
                interactive: true,
                title: '<img src="styles/legend/Hidrants_2.png" /> Hidrants'
            });
var format_ElementossistemaMasalet_3 = new ol.format.GeoJSON();
var features_ElementossistemaMasalet_3 = format_ElementossistemaMasalet_3.readFeatures(json_ElementossistemaMasalet_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:25830'});
var jsonSource_ElementossistemaMasalet_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ElementossistemaMasalet_3.addFeatures(features_ElementossistemaMasalet_3);
cluster_ElementossistemaMasalet_3 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_ElementossistemaMasalet_3
});
var lyr_ElementossistemaMasalet_3 = new ol.layer.Vector({
                declutter: false,
                source:cluster_ElementossistemaMasalet_3, 
                style: style_ElementossistemaMasalet_3,
                popuplayertitle: 'Elementos sistema Masalet',
                interactive: true,
                title: '<img src="styles/legend/ElementossistemaMasalet_3.png" /> Elementos sistema Masalet'
            });
var format_HidrantsAlbalat_4 = new ol.format.GeoJSON();
var features_HidrantsAlbalat_4 = format_HidrantsAlbalat_4.readFeatures(json_HidrantsAlbalat_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:25830'});
var jsonSource_HidrantsAlbalat_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_HidrantsAlbalat_4.addFeatures(features_HidrantsAlbalat_4);
cluster_HidrantsAlbalat_4 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_HidrantsAlbalat_4
});
var lyr_HidrantsAlbalat_4 = new ol.layer.Vector({
                declutter: false,
                source:cluster_HidrantsAlbalat_4, 
                style: style_HidrantsAlbalat_4,
                popuplayertitle: 'Hidrants Albalat',
                interactive: true,
                title: '<img src="styles/legend/HidrantsAlbalat_4.png" /> Hidrants Albalat'
            });
var format_LmithistricMasalet_5 = new ol.format.GeoJSON();
var features_LmithistricMasalet_5 = format_LmithistricMasalet_5.readFeatures(json_LmithistricMasalet_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:25830'});
var jsonSource_LmithistricMasalet_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LmithistricMasalet_5.addFeatures(features_LmithistricMasalet_5);
var lyr_LmithistricMasalet_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LmithistricMasalet_5, 
                style: style_LmithistricMasalet_5,
                popuplayertitle: 'Límit històric Masalet',
                interactive: true,
                title: '<img src="styles/legend/LmithistricMasalet_5.png" /> Límit històric Masalet'
            });
var format_Masalet_tradicional_6 = new ol.format.GeoJSON();
var features_Masalet_tradicional_6 = format_Masalet_tradicional_6.readFeatures(json_Masalet_tradicional_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:25830'});
var jsonSource_Masalet_tradicional_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Masalet_tradicional_6.addFeatures(features_Masalet_tradicional_6);
var lyr_Masalet_tradicional_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Masalet_tradicional_6, 
                style: style_Masalet_tradicional_6,
                popuplayertitle: 'Masalet_tradicional',
                interactive: true,
                title: '<img src="styles/legend/Masalet_tradicional_6.png" /> Masalet_tradicional'
            });
var format_ElementssistemaMasalet_7 = new ol.format.GeoJSON();
var features_ElementssistemaMasalet_7 = format_ElementssistemaMasalet_7.readFeatures(json_ElementssistemaMasalet_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:25830'});
var jsonSource_ElementssistemaMasalet_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ElementssistemaMasalet_7.addFeatures(features_ElementssistemaMasalet_7);
cluster_ElementssistemaMasalet_7 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_ElementssistemaMasalet_7
});
var lyr_ElementssistemaMasalet_7 = new ol.layer.Vector({
                declutter: false,
                source:cluster_ElementssistemaMasalet_7, 
                style: style_ElementssistemaMasalet_7,
                popuplayertitle: 'Elements sistema Masalet',
                interactive: true,
                title: '<img src="styles/legend/ElementssistemaMasalet_7.png" /> Elements sistema Masalet'
            });
var format_SquiesMasalet_8 = new ol.format.GeoJSON();
var features_SquiesMasalet_8 = format_SquiesMasalet_8.readFeatures(json_SquiesMasalet_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:25830'});
var jsonSource_SquiesMasalet_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SquiesMasalet_8.addFeatures(features_SquiesMasalet_8);
var lyr_SquiesMasalet_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SquiesMasalet_8, 
                style: style_SquiesMasalet_8,
                popuplayertitle: 'Séquies Masalet',
                interactive: true,
    title: 'Séquies Masalet<br />\
    <img src="styles/legend/SquiesMasalet_8_0.png" /> Séquia<br />\
    <img src="styles/legend/SquiesMasalet_8_1.png" /> Braçal<br />\
    <img src="styles/legend/SquiesMasalet_8_2.png" /> Ramal<br />' });
var group_Regtradicional = new ol.layer.Group({
                                layers: [lyr_LmithistricMasalet_5,lyr_Masalet_tradicional_6,lyr_ElementssistemaMasalet_7,],
                                fold: 'open',
                                title: 'Reg tradicional'});
var group_SistemaGoteo = new ol.layer.Group({
                                layers: [lyr_Hidrants_2,lyr_ElementossistemaMasalet_3,lyr_HidrantsAlbalat_4,],
                                fold: 'open',
                                title: 'Sistema Goteo'});
var group_Cartografas = new ol.layer.Group({
                                layers: [lyr_OSMStandard_0,lyr_OSMSatellite_1,],
                                fold: 'close',
                                title: 'Cartografías'});

lyr_OSMStandard_0.setVisible(true);lyr_OSMSatellite_1.setVisible(false);lyr_Hidrants_2.setVisible(true);lyr_ElementossistemaMasalet_3.setVisible(true);lyr_HidrantsAlbalat_4.setVisible(true);lyr_LmithistricMasalet_5.setVisible(true);lyr_Masalet_tradicional_6.setVisible(true);lyr_ElementssistemaMasalet_7.setVisible(true);lyr_SquiesMasalet_8.setVisible(true);
var layersList = [group_Cartografas,group_SistemaGoteo,group_Regtradicional,lyr_SquiesMasalet_8];
lyr_Hidrants_2.set('fieldAliases', {'fid': 'fid', 'Nº Hidrant': 'Nº Hidrant', });
lyr_ElementossistemaMasalet_3.set('fieldAliases', {'fid': 'fid', 'Nom': 'Nom', 'Características': 'Características', });
lyr_HidrantsAlbalat_4.set('fieldAliases', {'fid': 'fid', 'Nº hidrant': 'Nº hidrant', });
lyr_LmithistricMasalet_5.set('fieldAliases', {'fid': 'fid', 'Época': 'Época', });
lyr_Masalet_tradicional_6.set('fieldAliases', {'fid': 'fid', 'Nom': 'Nom', 'Tipologia': 'Tipologia', 'Secció': 'Secció', });
lyr_ElementssistemaMasalet_7.set('fieldAliases', {'fid': 'fid', 'Nom': 'Nom', });
lyr_SquiesMasalet_8.set('fieldAliases', {'fid': 'fid', 'Nom': 'Nom', 'Tipologia': 'Tipologia', 'SIMBOLOGIA': 'SIMBOLOGIA', });
lyr_Hidrants_2.set('fieldImages', {'fid': 'TextEdit', 'Nº Hidrant': 'Range', });
lyr_ElementossistemaMasalet_3.set('fieldImages', {'fid': 'TextEdit', 'Nom': 'TextEdit', 'Características': 'TextEdit', });
lyr_HidrantsAlbalat_4.set('fieldImages', {'fid': 'TextEdit', 'Nº hidrant': 'Range', });
lyr_LmithistricMasalet_5.set('fieldImages', {'fid': 'TextEdit', 'Época': 'TextEdit', });
lyr_Masalet_tradicional_6.set('fieldImages', {'fid': 'TextEdit', 'Nom': 'TextEdit', 'Tipologia': 'TextEdit', 'Secció': 'TextEdit', });
lyr_ElementssistemaMasalet_7.set('fieldImages', {'fid': 'TextEdit', 'Nom': 'TextEdit', });
lyr_SquiesMasalet_8.set('fieldImages', {'fid': 'TextEdit', 'Nom': 'TextEdit', 'Tipologia': 'TextEdit', 'SIMBOLOGIA': 'TextEdit', });
lyr_Hidrants_2.set('fieldLabels', {'fid': 'hidden field', 'Nº Hidrant': 'inline label - always visible', });
lyr_ElementossistemaMasalet_3.set('fieldLabels', {'fid': 'hidden field', 'Nom': 'inline label - always visible', 'Características': 'inline label - always visible', });
lyr_HidrantsAlbalat_4.set('fieldLabels', {'fid': 'hidden field', 'Nº hidrant': 'inline label - always visible', });
lyr_LmithistricMasalet_5.set('fieldLabels', {'fid': 'hidden field', 'Época': 'inline label - always visible', });
lyr_Masalet_tradicional_6.set('fieldLabels', {'fid': 'hidden field', 'Nom': 'inline label - always visible', 'Tipologia': 'inline label - always visible', 'Secció': 'inline label - always visible', });
lyr_ElementssistemaMasalet_7.set('fieldLabels', {'fid': 'hidden field', 'Nom': 'inline label - always visible', });
lyr_SquiesMasalet_8.set('fieldLabels', {'fid': 'hidden field', 'Nom': 'inline label - always visible', 'Tipologia': 'inline label - always visible', 'SIMBOLOGIA': 'hidden field', });
lyr_SquiesMasalet_8.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
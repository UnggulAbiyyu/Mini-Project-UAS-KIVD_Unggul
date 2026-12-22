var wms_layers = [];

var format_ADM_Wonosobo_0 = new ol.format.GeoJSON();
var features_ADM_Wonosobo_0 = format_ADM_Wonosobo_0.readFeatures(json_ADM_Wonosobo_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ADM_Wonosobo_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ADM_Wonosobo_0.addFeatures(features_ADM_Wonosobo_0);
var lyr_ADM_Wonosobo_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ADM_Wonosobo_0, 
                style: style_ADM_Wonosobo_0,
                popuplayertitle: 'ADM_Wonosobo',
                interactive: true,
    title: 'ADM_Wonosobo<br />\
    <img src="styles/legend/ADM_Wonosobo_0_0.png" /> Garung<br />\
    <img src="styles/legend/ADM_Wonosobo_0_1.png" /> Kalibawang<br />\
    <img src="styles/legend/ADM_Wonosobo_0_2.png" /> Kalikajar<br />\
    <img src="styles/legend/ADM_Wonosobo_0_3.png" /> Kaliwiro<br />\
    <img src="styles/legend/ADM_Wonosobo_0_4.png" /> Kejajar<br />\
    <img src="styles/legend/ADM_Wonosobo_0_5.png" /> Kepil<br />\
    <img src="styles/legend/ADM_Wonosobo_0_6.png" /> Kertek<br />\
    <img src="styles/legend/ADM_Wonosobo_0_7.png" /> Leksono<br />\
    <img src="styles/legend/ADM_Wonosobo_0_8.png" /> Mojotengah<br />\
    <img src="styles/legend/ADM_Wonosobo_0_9.png" /> Sapuran<br />\
    <img src="styles/legend/ADM_Wonosobo_0_10.png" /> Selomerto<br />\
    <img src="styles/legend/ADM_Wonosobo_0_11.png" /> Sukoharjo<br />\
    <img src="styles/legend/ADM_Wonosobo_0_12.png" /> Wadaslintang<br />\
    <img src="styles/legend/ADM_Wonosobo_0_13.png" /> Watumalang<br />\
    <img src="styles/legend/ADM_Wonosobo_0_14.png" /> Wonosobo<br />' });
var format_LokasiWisata_1 = new ol.format.GeoJSON();
var features_LokasiWisata_1 = format_LokasiWisata_1.readFeatures(json_LokasiWisata_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LokasiWisata_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LokasiWisata_1.addFeatures(features_LokasiWisata_1);
var lyr_LokasiWisata_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LokasiWisata_1, 
                style: style_LokasiWisata_1,
                popuplayertitle: 'Lokasi Wisata',
                interactive: true,
                title: '<img src="styles/legend/LokasiWisata_1.png" /> Lokasi Wisata'
            });
var group_LokasiWisata = new ol.layer.Group({
                                layers: [lyr_ADM_Wonosobo_0,lyr_LokasiWisata_1,],
                                fold: 'open',
                                title: 'Lokasi Wisata'});

lyr_ADM_Wonosobo_0.setVisible(true);lyr_LokasiWisata_1.setVisible(true);
var layersList = [group_LokasiWisata];
lyr_ADM_Wonosobo_0.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'WADMKC': 'WADMKC', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_LokasiWisata_1.set('fieldAliases', {'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_ADM_Wonosobo_0.set('fieldImages', {'OBJECTID': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_LokasiWisata_1.set('fieldImages', {'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', });
lyr_ADM_Wonosobo_0.set('fieldLabels', {'OBJECTID': 'no label', 'WADMKC': 'inline label - always visible', 'WADMKK': 'no label', 'WADMPR': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_LokasiWisata_1.set('fieldLabels', {'Name': 'inline label - visible with data', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_LokasiWisata_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
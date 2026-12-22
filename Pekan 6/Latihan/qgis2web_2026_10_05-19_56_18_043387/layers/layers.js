var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 0.600000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Kota_Tangerang_Kelurahan_1 = new ol.format.GeoJSON();
var features_Kota_Tangerang_Kelurahan_1 = format_Kota_Tangerang_Kelurahan_1.readFeatures(json_Kota_Tangerang_Kelurahan_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Kota_Tangerang_Kelurahan_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Kota_Tangerang_Kelurahan_1.addFeatures(features_Kota_Tangerang_Kelurahan_1);
var lyr_Kota_Tangerang_Kelurahan_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Kota_Tangerang_Kelurahan_1, 
                style: style_Kota_Tangerang_Kelurahan_1,
                popuplayertitle: 'Kota_Tangerang_Kelurahan',
                interactive: true,
                title: '<img src="styles/legend/Kota_Tangerang_Kelurahan_1.png" /> Kota_Tangerang_Kelurahan'
            });
var format_Data_Rumah_Sakit_2 = new ol.format.GeoJSON();
var features_Data_Rumah_Sakit_2 = format_Data_Rumah_Sakit_2.readFeatures(json_Data_Rumah_Sakit_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Data_Rumah_Sakit_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Data_Rumah_Sakit_2.addFeatures(features_Data_Rumah_Sakit_2);
var lyr_Data_Rumah_Sakit_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Data_Rumah_Sakit_2, 
                style: style_Data_Rumah_Sakit_2,
                popuplayertitle: 'Data_Rumah_Sakit',
                interactive: true,
                title: '<img src="styles/legend/Data_Rumah_Sakit_2.png" /> Data_Rumah_Sakit'
            });

lyr_OSMStandard_0.setVisible(true);lyr_Kota_Tangerang_Kelurahan_1.setVisible(true);lyr_Data_Rumah_Sakit_2.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_Kota_Tangerang_Kelurahan_1,lyr_Data_Rumah_Sakit_2];
lyr_Kota_Tangerang_Kelurahan_1.set('fieldAliases', {'objectid': 'objectid', 'kdprov': 'kdprov', 'prov': 'prov', 'kdkab': 'kdkab', 'kabupaten': 'kabupaten', 'kdkec': 'kdkec', 'kecamatan': 'kecamatan', 'kdkel': 'kdkel', 'kelurahan': 'kelurahan', 'igd.sde.ke': 'igd.sde.ke', 'st_area(sh': 'st_area(sh', 'st_length(': 'st_length(', });
lyr_Data_Rumah_Sakit_2.set('fieldAliases', {'NO': 'NO', 'NAMA RUMAH': 'NAMA RUMAH', 'LINTANG': 'LINTANG', 'BUJUR': 'BUJUR', 'JML HARI R': 'JML HARI R', 'JUMLAH TT': 'JUMLAH TT', 'BOR (%)': 'BOR (%)', 'JML PASIEN': 'JML PASIEN', 'JML LAMA D': 'JML LAMA D', 'LOS': 'LOS', 'TOI': 'TOI', 'JML TOTAL': 'JML TOTAL', 'GDR': 'GDR', 'JML KEMATI': 'JML KEMATI', 'NDR': 'NDR', 'LINK FOTO': 'LINK FOTO', });
lyr_Kota_Tangerang_Kelurahan_1.set('fieldImages', {'objectid': 'TextEdit', 'kdprov': 'TextEdit', 'prov': 'TextEdit', 'kdkab': 'TextEdit', 'kabupaten': 'TextEdit', 'kdkec': 'TextEdit', 'kecamatan': 'TextEdit', 'kdkel': 'TextEdit', 'kelurahan': 'TextEdit', 'igd.sde.ke': 'TextEdit', 'st_area(sh': 'TextEdit', 'st_length(': 'TextEdit', });
lyr_Data_Rumah_Sakit_2.set('fieldImages', {'NO': 'TextEdit', 'NAMA RUMAH': 'TextEdit', 'LINTANG': 'TextEdit', 'BUJUR': 'TextEdit', 'JML HARI R': 'TextEdit', 'JUMLAH TT': 'TextEdit', 'BOR (%)': 'TextEdit', 'JML PASIEN': 'TextEdit', 'JML LAMA D': 'TextEdit', 'LOS': 'TextEdit', 'TOI': 'TextEdit', 'JML TOTAL': 'TextEdit', 'GDR': 'TextEdit', 'JML KEMATI': 'TextEdit', 'NDR': 'TextEdit', 'LINK FOTO': 'TextEdit', });
lyr_Kota_Tangerang_Kelurahan_1.set('fieldLabels', {'objectid': 'no label', 'kdprov': 'no label', 'prov': 'no label', 'kdkab': 'no label', 'kabupaten': 'no label', 'kdkec': 'no label', 'kecamatan': 'no label', 'kdkel': 'no label', 'kelurahan': 'no label', 'igd.sde.ke': 'no label', 'st_area(sh': 'no label', 'st_length(': 'no label', });
lyr_Data_Rumah_Sakit_2.set('fieldLabels', {'NO': 'inline label - always visible', 'NAMA RUMAH': 'inline label - always visible', 'LINTANG': 'inline label - always visible', 'BUJUR': 'inline label - always visible', 'JML HARI R': 'inline label - always visible', 'JUMLAH TT': 'inline label - always visible', 'BOR (%)': 'inline label - always visible', 'JML PASIEN': 'inline label - always visible', 'JML LAMA D': 'inline label - always visible', 'LOS': 'inline label - always visible', 'TOI': 'inline label - always visible', 'JML TOTAL': 'inline label - always visible', 'GDR': 'inline label - always visible', 'JML KEMATI': 'inline label - always visible', 'NDR': 'inline label - always visible', 'LINK FOTO': 'inline label - always visible', });
lyr_Data_Rumah_Sakit_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
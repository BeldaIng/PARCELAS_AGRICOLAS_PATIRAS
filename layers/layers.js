var wms_layers = [];

var lyr_BASEORTOFOTO2024_0 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://terramapas.icv.gva.es/0202_2024CVAL0025",
                              attributions: ' ',
                              params: {
                                "LAYERS": "2024CVAL0025_RGB",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'BASE ORTOFOTO 2024',
                            popuplayertitle: 'BASE ORTOFOTO 2024',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_BASEORTOFOTO2024_0, 0]);
var format_EJESDECARREERAS_1 = new ol.format.GeoJSON();
var features_EJESDECARREERAS_1 = format_EJESDECARREERAS_1.readFeatures(json_EJESDECARREERAS_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_EJESDECARREERAS_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_EJESDECARREERAS_1.addFeatures(features_EJESDECARREERAS_1);
var lyr_EJESDECARREERAS_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_EJESDECARREERAS_1, 
                style: style_EJESDECARREERAS_1,
                popuplayertitle: 'EJES DE CARREERAS',
                interactive: true,
                title: '<img src="styles/legend/EJESDECARREERAS_1.png" /> EJES DE CARREERAS'
            });
var format_PARCELASAGRCOLASPATIRAS_2 = new ol.format.GeoJSON();
var features_PARCELASAGRCOLASPATIRAS_2 = format_PARCELASAGRCOLASPATIRAS_2.readFeatures(json_PARCELASAGRCOLASPATIRAS_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PARCELASAGRCOLASPATIRAS_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PARCELASAGRCOLASPATIRAS_2.addFeatures(features_PARCELASAGRCOLASPATIRAS_2);
var lyr_PARCELASAGRCOLASPATIRAS_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PARCELASAGRCOLASPATIRAS_2, 
                style: style_PARCELASAGRCOLASPATIRAS_2,
                popuplayertitle: 'PARCELAS AGRÍCOLAS PATIRAS',
                interactive: true,
    title: 'PARCELAS AGRÍCOLAS PATIRAS<br />\
    <img src="styles/legend/PARCELASAGRCOLASPATIRAS_2_0.png" /> BALSA Y CASETA_<2 AÑOS<br />\
    <img src="styles/legend/PARCELASAGRCOLASPATIRAS_2_1.png" /> CASETA_<2 AÑOS<br />\
    <img src="styles/legend/PARCELASAGRCOLASPATIRAS_2_2.png" /> EMPELTRE_10-5 AÑOS<br />\
    <img src="styles/legend/PARCELASAGRCOLASPATIRAS_2_3.png" /> FORESTAL_10-5 AÑOS<br />\
    <img src="styles/legend/PARCELASAGRCOLASPATIRAS_2_4.png" /> GENOVESA_>15 AÑOS<br />\
    <img src="styles/legend/PARCELASAGRCOLASPATIRAS_2_5.png" /> GENOVESA_10-5 AÑOS<br />\
    <img src="styles/legend/PARCELASAGRCOLASPATIRAS_2_6.png" /> GRECIA_<2 AÑOS<br />\
    <img src="styles/legend/PARCELASAGRCOLASPATIRAS_2_7.png" /> GRECIA_<5 AÑOS<br />\
    <img src="styles/legend/PARCELASAGRCOLASPATIRAS_2_8.png" /> GRECIA_>15 AÑOS<br />\
    <img src="styles/legend/PARCELASAGRCOLASPATIRAS_2_9.png" /> GRECIA_10-5 AÑOS<br />\
    <img src="styles/legend/PARCELASAGRCOLASPATIRAS_2_10.png" /> ROJAL_>15 AÑOS<br />\
    <img src="styles/legend/PARCELASAGRCOLASPATIRAS_2_11.png" /> OLIVARES VIEJOS / PENDIENTE PLANTACIÓN<br />' });
var lyr_NOMENCLTORTOPONMICO_3 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://terramapas.icv.gva.es/0103_NTV",
                              attributions: ' ',
                              params: {
                                "LAYERS": "OWS_0103_NTV",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'NOMENCLÁTOR TOPONÍMICO',
                            popuplayertitle: 'NOMENCLÁTOR TOPONÍMICO',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_NOMENCLTORTOPONMICO_3, 0]);

lyr_BASEORTOFOTO2024_0.setVisible(true);lyr_EJESDECARREERAS_1.setVisible(true);lyr_PARCELASAGRCOLASPATIRAS_2.setVisible(true);lyr_NOMENCLTORTOPONMICO_3.setVisible(true);
var layersList = [lyr_BASEORTOFOTO2024_0,lyr_EJESDECARREERAS_1,lyr_PARCELASAGRCOLASPATIRAS_2,lyr_NOMENCLTORTOPONMICO_3];
lyr_EJESDECARREERAS_1.set('fieldAliases', {'MODIFICADO': 'MODIFICADO', 'N_PLAT': 'N_PLAT', 'LENGTH': 'LENGTH', 'LONG': 'LONG', 'NOM_ANT': 'NOM_ANT', 'NOM_ACT': 'NOM_ACT', 'NOM_FUT': 'NOM_FUT', 'TIT_ANT': 'TIT_ANT', 'TIT_ACT': 'TIT_ACT', 'TIT_FUT': 'TIT_FUT', 'TIPUS_ANT': 'TIPUS_ANT', 'TIPUS_ACT': 'TIPUS_ACT', 'TIPUS_FUT': 'TIPUS_FUT', 'LLEG_ACT': 'LLEG_ACT', 'LLEG_FUT': 'LLEG_FUT', 'ROTONDA': 'ROTONDA', 'SENTIDOS': 'SENTIDOS', 'SEC_CONS': 'SEC_CONS', 'TUNEL': 'TUNEL', 'ID_TUNEL': 'ID_TUNEL', 'LLEG_WMS': 'LLEG_WMS', 'FECHA_MOD': 'FECHA_MOD', 'FECHA_ENT': 'FECHA_ENT', 'FECHA_SAL': 'FECHA_SAL', 'ACT': 'ACT', 'GRAN_CAP': 'GRAN_CAP', 'NOU_CAT': 'NOU_CAT', });
lyr_PARCELASAGRCOLASPATIRAS_2.set('fieldAliases', {'PCAT1': 'PCAT1', 'PCAT2': 'PCAT2', 'MASA': 'MASA', 'PARCELA': 'PARCELA', 'REFCAT': 'REFCAT', 'PROPIEDAD': 'PROPIEDAD', 'PLANTA': 'PLANTA', 'MARCO': 'MARCO', 'SUP.ARB': 'SUP.ARB', 'Nº ARBOLE': 'Nº ARBOLE', 'ANY PLANTA': 'ANY PLANTA', 'EDAD': 'EDAD', 'TIPO RIEGO': 'TIPO RIEGO', 'SECTOR RIE': 'SECTOR RIE', 'PAC': 'PAC', 'SECTOR R1': 'SECTOR R1', 'SUP202603': 'SUP202603', 'PLANTEDAD': 'PLANTEDAD', });
lyr_EJESDECARREERAS_1.set('fieldImages', {'MODIFICADO': 'TextEdit', 'N_PLAT': 'TextEdit', 'LENGTH': 'TextEdit', 'LONG': 'TextEdit', 'NOM_ANT': 'TextEdit', 'NOM_ACT': 'TextEdit', 'NOM_FUT': 'TextEdit', 'TIT_ANT': 'Range', 'TIT_ACT': 'Range', 'TIT_FUT': 'Range', 'TIPUS_ANT': 'TextEdit', 'TIPUS_ACT': 'TextEdit', 'TIPUS_FUT': 'TextEdit', 'LLEG_ACT': 'TextEdit', 'LLEG_FUT': 'TextEdit', 'ROTONDA': 'Range', 'SENTIDOS': 'Range', 'SEC_CONS': 'TextEdit', 'TUNEL': 'TextEdit', 'ID_TUNEL': 'TextEdit', 'LLEG_WMS': 'TextEdit', 'FECHA_MOD': 'DateTime', 'FECHA_ENT': 'DateTime', 'FECHA_SAL': 'DateTime', 'ACT': 'Range', 'GRAN_CAP': 'TextEdit', 'NOU_CAT': 'TextEdit', });
lyr_PARCELASAGRCOLASPATIRAS_2.set('fieldImages', {'PCAT1': 'TextEdit', 'PCAT2': 'TextEdit', 'MASA': 'TextEdit', 'PARCELA': 'TextEdit', 'REFCAT': 'TextEdit', 'PROPIEDAD': 'TextEdit', 'PLANTA': 'TextEdit', 'MARCO': 'TextEdit', 'SUP.ARB': 'TextEdit', 'Nº ARBOLE': 'TextEdit', 'ANY PLANTA': 'TextEdit', 'EDAD': 'TextEdit', 'TIPO RIEGO': 'TextEdit', 'SECTOR RIE': 'TextEdit', 'PAC': 'TextEdit', 'SECTOR R1': 'TextEdit', 'SUP202603': 'TextEdit', 'PLANTEDAD': 'TextEdit', });
lyr_EJESDECARREERAS_1.set('fieldLabels', {'MODIFICADO': 'no label', 'N_PLAT': 'no label', 'LENGTH': 'no label', 'LONG': 'no label', 'NOM_ANT': 'no label', 'NOM_ACT': 'no label', 'NOM_FUT': 'no label', 'TIT_ANT': 'no label', 'TIT_ACT': 'no label', 'TIT_FUT': 'no label', 'TIPUS_ANT': 'no label', 'TIPUS_ACT': 'no label', 'TIPUS_FUT': 'no label', 'LLEG_ACT': 'no label', 'LLEG_FUT': 'no label', 'ROTONDA': 'no label', 'SENTIDOS': 'no label', 'SEC_CONS': 'no label', 'TUNEL': 'no label', 'ID_TUNEL': 'no label', 'LLEG_WMS': 'no label', 'FECHA_MOD': 'no label', 'FECHA_ENT': 'no label', 'FECHA_SAL': 'no label', 'ACT': 'no label', 'GRAN_CAP': 'no label', 'NOU_CAT': 'no label', });
lyr_PARCELASAGRCOLASPATIRAS_2.set('fieldLabels', {'PCAT1': 'inline label - visible with data', 'PCAT2': 'inline label - visible with data', 'MASA': 'inline label - visible with data', 'PARCELA': 'inline label - visible with data', 'REFCAT': 'inline label - visible with data', 'PROPIEDAD': 'inline label - visible with data', 'PLANTA': 'inline label - visible with data', 'MARCO': 'inline label - visible with data', 'SUP.ARB': 'inline label - visible with data', 'Nº ARBOLE': 'inline label - visible with data', 'ANY PLANTA': 'inline label - visible with data', 'EDAD': 'inline label - visible with data', 'TIPO RIEGO': 'inline label - visible with data', 'SECTOR RIE': 'inline label - visible with data', 'PAC': 'inline label - visible with data', 'SECTOR R1': 'inline label - visible with data', 'SUP202603': 'inline label - visible with data', 'PLANTEDAD': 'inline label - visible with data', });
lyr_PARCELASAGRCOLASPATIRAS_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
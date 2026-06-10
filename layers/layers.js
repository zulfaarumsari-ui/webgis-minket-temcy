var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_shop_1 = new ol.format.GeoJSON();
var features_shop_1 = format_shop_1.readFeatures(json_shop_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_shop_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_shop_1.addFeatures(features_shop_1);
var lyr_shop_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_shop_1, 
                style: style_shop_1,
                popuplayertitle: 'shop',
                interactive: true,
                title: '<img src="styles/legend/shop_1.png" /> shop'
            });
var format_shop_2 = new ol.format.GeoJSON();
var features_shop_2 = format_shop_2.readFeatures(json_shop_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_shop_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_shop_2.addFeatures(features_shop_2);
var lyr_shop_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_shop_2, 
                style: style_shop_2,
                popuplayertitle: 'shop',
                interactive: true,
                title: '<img src="styles/legend/shop_2.png" /> shop'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_shop_1.setVisible(true);lyr_shop_2.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_shop_1,lyr_shop_2];
lyr_shop_1.set('fieldAliases', {'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'shop': 'shop', 'phone': 'phone', 'payment:paypal': 'payment:paypal', 'payment:debit_cards': 'payment:debit_cards', 'opening_hours': 'opening_hours', 'addr:subdistrict': 'addr:subdistrict', 'addr:postcode': 'addr:postcode', 'addr:district': 'addr:district', 'payment:cash': 'payment:cash', 'clothes': 'clothes', 'addr:street': 'addr:street', 'addr:housenumber': 'addr:housenumber', 'addr:city': 'addr:city', 'name:ja': 'name:ja', 'name:id': 'name:id', 'name:en': 'name:en', 'brand:wikipedia': 'brand:wikipedia', 'air_conditioning': 'air_conditioning', 'website': 'website', 'toilets:unisex': 'toilets:unisex', 'toilets:access': 'toilets:access', 'toilets': 'toilets', 'operator': 'operator', 'name': 'name', 'brand:wikidata': 'brand:wikidata', 'brand': 'brand', });
lyr_shop_2.set('fieldAliases', {'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'shop': 'shop', 'description': 'description', 'addr:housenumber': 'addr:housenumber', 'payment:cash': 'payment:cash', 'opening_hours': 'opening_hours', 'addr:street': 'addr:street', 'addr:postcode': 'addr:postcode', 'addr:city': 'addr:city', 'toilets:unisex': 'toilets:unisex', 'website': 'website', 'toilets:access': 'toilets:access', 'toilets': 'toilets', 'operator': 'operator', 'name:ja': 'name:ja', 'name:id': 'name:id', 'name:en': 'name:en', 'brand:wikipedia': 'brand:wikipedia', 'air_conditioning': 'air_conditioning', 'name': 'name', 'building': 'building', 'brand:wikidata': 'brand:wikidata', 'brand': 'brand', });
lyr_shop_1.set('fieldImages', {'full_id': '', 'osm_id': '', 'osm_type': '', 'shop': '', 'phone': '', 'payment:paypal': '', 'payment:debit_cards': '', 'opening_hours': '', 'addr:subdistrict': '', 'addr:postcode': '', 'addr:district': '', 'payment:cash': '', 'clothes': '', 'addr:street': '', 'addr:housenumber': '', 'addr:city': '', 'name:ja': '', 'name:id': '', 'name:en': '', 'brand:wikipedia': '', 'air_conditioning': '', 'website': '', 'toilets:unisex': '', 'toilets:access': '', 'toilets': '', 'operator': '', 'name': '', 'brand:wikidata': '', 'brand': '', });
lyr_shop_2.set('fieldImages', {'full_id': '', 'osm_id': '', 'osm_type': '', 'shop': '', 'description': '', 'addr:housenumber': '', 'payment:cash': '', 'opening_hours': '', 'addr:street': '', 'addr:postcode': '', 'addr:city': '', 'toilets:unisex': '', 'website': '', 'toilets:access': '', 'toilets': '', 'operator': '', 'name:ja': '', 'name:id': '', 'name:en': '', 'brand:wikipedia': '', 'air_conditioning': '', 'name': '', 'building': '', 'brand:wikidata': '', 'brand': '', });
lyr_shop_1.set('fieldLabels', {'full_id': 'header label - visible with data', 'osm_id': 'hidden field', 'osm_type': 'hidden field', 'shop': 'header label - visible with data', 'phone': 'hidden field', 'payment:paypal': 'hidden field', 'payment:debit_cards': 'hidden field', 'opening_hours': 'hidden field', 'addr:subdistrict': 'hidden field', 'addr:postcode': 'hidden field', 'addr:district': 'hidden field', 'payment:cash': 'hidden field', 'clothes': 'hidden field', 'addr:street': 'hidden field', 'addr:housenumber': 'hidden field', 'addr:city': 'hidden field', 'name:ja': 'hidden field', 'name:id': 'hidden field', 'name:en': 'hidden field', 'brand:wikipedia': 'hidden field', 'air_conditioning': 'hidden field', 'website': 'hidden field', 'toilets:unisex': 'hidden field', 'toilets:access': 'hidden field', 'toilets': 'hidden field', 'operator': 'hidden field', 'name': 'header label - visible with data', 'brand:wikidata': 'hidden field', 'brand': 'hidden field', });
lyr_shop_2.set('fieldLabels', {'full_id': 'header label - visible with data', 'osm_id': 'hidden field', 'osm_type': 'hidden field', 'shop': 'header label - visible with data', 'description': 'hidden field', 'addr:housenumber': 'hidden field', 'payment:cash': 'hidden field', 'opening_hours': 'hidden field', 'addr:street': 'hidden field', 'addr:postcode': 'hidden field', 'addr:city': 'hidden field', 'toilets:unisex': 'hidden field', 'website': 'hidden field', 'toilets:access': 'hidden field', 'toilets': 'hidden field', 'operator': 'hidden field', 'name:ja': 'hidden field', 'name:id': 'hidden field', 'name:en': 'hidden field', 'brand:wikipedia': 'hidden field', 'air_conditioning': 'hidden field', 'name': 'header label - visible with data', 'building': 'hidden field', 'brand:wikidata': 'hidden field', 'brand': 'hidden field', });
lyr_shop_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
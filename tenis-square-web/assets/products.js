/* =========================================================
   CATÁLOGO DE PRODUCTOS — edita aquí tu inventario
   ---------------------------------------------------------
   id:      identificador único (sin espacios ni tildes)
   marca:   Nike, Jordan, Adidas, Osiris, New Balance...
   nombre:  nombre del modelo
   precio:  precio normal en pesos (sin puntos)
   oferta:  precio de oferta (0 si no tiene)
   genero:  'Hombre', 'Mujer' o 'Unisex'
   tallas:  tallas disponibles (las que no estén salen tachadas)
   fotos:   rutas de tus fotos, ej. ['img/productos/peril-1.jpg','img/productos/peril-2.jpg']
            si lo dejas vacío [] se muestra una ilustración
   colores: [suela, cuerpo, detalles, cordones] para la ilustración
   forma:   'bajo' o 'alto' (ilustración)
   nuevo / top: true para mostrar en "Lo nuevo" o "Lo más pedido"
   ========================================================= */
window.TS_PRODUCTS = [
  {id:'sb-dunk-born-raised', marca:'Nike', nombre:'Nike SB Dunk Low x Born x Raised "One Block at a Time"', precio:205000, oferta:0, genero:'Unisex', tallas:[35,36,37,38,39,40,41,42,43], fotos:['img/productos/sb-dunk-born-raised.jpg','img/productos/sb-dunk-born-raised-2.jpg','img/productos/sb-dunk-born-raised-3.jpg','img/productos/sb-dunk-born-raised-4.jpg','img/productos/sb-dunk-born-raised-5.jpg'], colores:['#f2efe9','#fbfaf7','#24402e','#fbfaf7'], forma:'bajo', nuevo:true, top:true},
  {id:'sb-dunk-jarritos', marca:'Nike', nombre:'Nike SB Dunk Low x Jarritos', precio:205000, oferta:0, genero:'Unisex', tallas:[35,36,37,38,39,40,41,42,43], fotos:['img/productos/sb-dunk-jarritos.jpg'], colores:['#f2efe9','#fbfaf7','#24402e','#fbfaf7'], forma:'bajo', nuevo:true, top:true},
  {id:'forum-grinch', marca:'Adidas', nombre:'Adidas Forum Low x The Grinch', precio:195000, oferta:0, genero:'Unisex', tallas:[35,36,37,38,39,40,41,42,43], fotos:['img/productos/forum-grinch.jpg'], colores:['#f2efe9','#fbfaf7','#24402e','#fbfaf7'], forma:'bajo', nuevo:true, top:true},
  {id:'nb-9060-navy', marca:'New Balance', nombre:'New Balance 9060 Navy', precio:195000, oferta:0, genero:'Unisex', tallas:[35,36,37,38,39,40,41,42,43], fotos:['img/productos/nb-9060-navy.jpg'], colores:['#f2efe9','#fbfaf7','#24402e','#fbfaf7'], forma:'bajo', nuevo:true, top:true},
  {id:'am-correlate', marca:'Nike', nombre:'Nike Air Max Correlate', precio:205000, oferta:0, genero:'Unisex', tallas:[35,36,37,38,39,40,41,42,43], fotos:['img/productos/am-correlate.jpg'], colores:['#f2efe9','#fbfaf7','#24402e','#fbfaf7'], forma:'bajo', nuevo:true},
  {id:'am-command-blanco', marca:'Nike', nombre:'Nike Air Max Command Triple White', precio:205000, oferta:0, genero:'Unisex', tallas:[35,36,37,38,39,40,41,42,43], fotos:['img/productos/am-command-blanco.jpg'], colores:['#f2efe9','#fbfaf7','#24402e','#fbfaf7'], forma:'bajo', nuevo:true},
  {id:'superstar-dumbo', marca:'Adidas', nombre:'Adidas Superstar x Disney Dumbo', precio:185000, oferta:0, genero:'Unisex', tallas:[35,36,37,38,39,40,41,42,43], fotos:['img/productos/superstar-dumbo.jpg'], colores:['#f2efe9','#fbfaf7','#24402e','#fbfaf7'], forma:'bajo', nuevo:true},
  {id:'puma-park-negro', marca:'Puma', nombre:'Puma Park Lifestyle Blanco Negro', precio:185000, oferta:0, genero:'Unisex', tallas:[35,36,37,38,39,40,41,42,43], fotos:['img/productos/puma-park-negro.jpg'], colores:['#f2efe9','#fbfaf7','#24402e','#fbfaf7'], forma:'bajo', nuevo:true},
  {id:'aj3-lucky-green', marca:'Jordan', nombre:'Air Jordan 3 Retro "Lucky Green"', precio:260000, oferta:0, genero:'Unisex', tallas:[35,36,37,38,39,40,41,42,43], fotos:['img/productos/aj3-lucky-green.jpg'], colores:['#f2efe9','#fbfaf7','#24402e','#fbfaf7'], forma:'alto', nuevo:true, top:true},
  {id:'aj3-negro-azul', marca:'Jordan', nombre:'Air Jordan 3 Retro Negro Azul', precio:250000, oferta:0, genero:'Unisex', tallas:[35,36,37,38,39,40,41,42,43], fotos:['img/productos/aj3-negro-azul.jpg','img/productos/aj3-negro-azul-2.jpg'], colores:['#f2efe9','#fbfaf7','#24402e','#fbfaf7'], forma:'alto', nuevo:true, top:true},
  {id:'lv-trainer-denim', marca:'Louis Vuitton', nombre:'LV Trainer Denim Negro', precio:300000, oferta:0, genero:'Unisex', tallas:[35,36,37,38,39,40,41,42,43], fotos:['img/productos/lv-trainer-denim.jpg'], colores:['#f2efe9','#fbfaf7','#24402e','#fbfaf7'], forma:'bajo', nuevo:true, top:true},
  {id:'aj1-low-olive', marca:'Jordan', nombre:'Air Jordan 1 Low x Travis Scott "Olive"', precio:240000, oferta:0, genero:'Unisex', tallas:[35,36,37,38,39,40,41,42,43], fotos:['img/productos/aj1-low-olive.jpg'], colores:['#f2efe9','#fbfaf7','#24402e','#fbfaf7'], forma:'bajo', nuevo:true, top:true},
  {id:'dunk-low-azul', marca:'Nike', nombre:'Nike Dunk Low Blanco Azul', precio:230000, oferta:0, genero:'Unisex', tallas:[35,36,37,38,39,40,41,42,43], fotos:['img/productos/dunk-low-azul.jpg'], colores:['#f2efe9','#fbfaf7','#24402e','#fbfaf7'], forma:'bajo', nuevo:true, top:true},
  {id:'badbunny-response', marca:'Adidas', nombre:'Adidas x Bad Bunny Response CL Crema', precio:250000, oferta:0, genero:'Unisex', tallas:[35,36,37,38,39,40,41,42,43], fotos:['img/productos/badbunny-response.jpg','img/productos/badbunny-response-2.jpg'], colores:['#f2efe9','#fbfaf7','#24402e','#fbfaf7'], forma:'bajo', nuevo:true, top:true},
  {id:'aj4-sail', marca:'Jordan', nombre:'Air Jordan 4 x Off-White "Sail"', precio:260000, oferta:0, genero:'Unisex', tallas:[35,36,37,38,39,40,41,42,43], fotos:['img/productos/aj4-sail.jpg'], colores:['#f2efe9','#fbfaf7','#24402e','#fbfaf7'], forma:'alto', nuevo:true, top:true},
  {id:'aj1-high-mocha', marca:'Jordan', nombre:'Air Jordan 1 High x Travis Scott "Mocha"', precio:250000, oferta:0, genero:'Unisex', tallas:[35,36,37,38,39,40,41,42,43], fotos:['img/productos/aj1-high-mocha.jpg'], colores:['#f2efe9','#fbfaf7','#24402e','#fbfaf7'], forma:'alto', top:true},
  {id:'aj3-blanco-azul', marca:'Jordan', nombre:'Air Jordan 3 Retro Blanco Azul', precio:250000, oferta:0, genero:'Unisex', tallas:[35,36,37,38,39,40,41,42,43], fotos:['img/productos/aj3-blanco-azul.jpg'], colores:['#f2efe9','#fbfaf7','#24402e','#fbfaf7'], forma:'alto', nuevo:true},
  {id:'aj3-negro-charol', marca:'Jordan', nombre:'Air Jordan 3 Retro Negro Charol', precio:250000, oferta:0, genero:'Unisex', tallas:[35,36,37,38,39,40,41,42,43], fotos:['img/productos/aj3-negro-charol.jpg'], colores:['#f2efe9','#fbfaf7','#24402e','#fbfaf7'], forma:'alto', nuevo:true},
  {id:'aj1-high-vino', marca:'Jordan', nombre:'Air Jordan 1 High Blanco Vino', precio:250000, oferta:0, genero:'Unisex', tallas:[35,36,37,38,39,40,41,42,43], fotos:['img/productos/aj1-high-vino.jpg'], colores:['#f2efe9','#fbfaf7','#24402e','#fbfaf7'], forma:'alto'},
  {id:'aj1-low-azul', marca:'Jordan', nombre:'Air Jordan 1 Low Blanco Azul Hielo', precio:240000, oferta:0, genero:'Unisex', tallas:[35,36,37,38,39,40,41,42,43], fotos:['img/productos/aj1-low-azul.jpg'], colores:['#f2efe9','#fbfaf7','#24402e','#fbfaf7'], forma:'bajo'},
  {id:'uptempo-gris', marca:'Nike', nombre:'Nike Air More Uptempo Gris', precio:260000, oferta:0, genero:'Unisex', tallas:[35,36,37,38,39,40,41,42,43], fotos:['img/productos/uptempo-gris.jpg'], colores:['#f2efe9','#fbfaf7','#24402e','#fbfaf7'], forma:'alto'},
  {id:'am90-blanco-dorado', marca:'Nike', nombre:'Nike Air Max 90 Blanco Dorado', precio:220000, oferta:0, genero:'Unisex', tallas:[35,36,37,38,39,40,41,42,43], fotos:['img/productos/am90-blanco-dorado.jpg'], colores:['#f2efe9','#fbfaf7','#24402e','#fbfaf7'], forma:'bajo'},
  {id:'af1-gris-charm', marca:'Nike', nombre:'Nike Air Force 1 Gris con Charm', precio:220000, oferta:180000, genero:'Unisex', tallas:[35,36,37,38,39,40,41,42,43], fotos:['img/productos/af1-gris-charm.jpg'], colores:['#f2efe9','#fbfaf7','#24402e','#fbfaf7'], forma:'bajo'},
  {id:'blazer-low-negro', marca:'Nike', nombre:'Nike Blazer Low Suede Negro', precio:220000, oferta:185000, genero:'Unisex', tallas:[35,36,37,38,39,40,41,42,43], fotos:['img/productos/blazer-low-negro.jpg'], colores:['#f2efe9','#fbfaf7','#24402e','#fbfaf7'], forma:'bajo'},
  {id:'sb-negro', marca:'Nike', nombre:'Nike SB Suede Negro', precio:200000, oferta:170000, genero:'Unisex', tallas:[35,36,37,38,39,40,41,42,43], fotos:['img/productos/sb-negro.jpg'], colores:['#f2efe9','#fbfaf7','#24402e','#fbfaf7'], forma:'bajo'},
  {id:'forum-low-azul', marca:'Adidas', nombre:'Adidas Forum Low Blanco Azul', precio:230000, oferta:0, genero:'Unisex', tallas:[35,36,37,38,39,40,41,42,43], fotos:['img/productos/forum-low-azul.jpg'], colores:['#f2efe9','#fbfaf7','#24402e','#fbfaf7'], forma:'bajo'},
  {id:'puma-suede-xl', marca:'Puma', nombre:'Puma Suede XL Negro', precio:220000, oferta:0, genero:'Unisex', tallas:[35,36,37,38,39,40,41,42,43], fotos:['img/productos/puma-suede-xl.jpg'], colores:['#f2efe9','#fbfaf7','#24402e','#fbfaf7'], forma:'bajo', nuevo:true},
  {id:'puma-park', marca:'Puma', nombre:'Puma Park Lifestyle Crema', precio:220000, oferta:0, genero:'Unisex', tallas:[35,36,37,38,39,40,41,42,43], fotos:['img/productos/puma-park.jpg','img/productos/puma-park-2.jpg'], colores:['#f2efe9','#fbfaf7','#24402e','#fbfaf7'], forma:'bajo'},
];

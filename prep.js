/* Mode « site en préparation » : mettre PAIX_PREP à false pour rouvrir tout le site. */
(function(){
var PAIX_PREP=true;
if(!PAIX_PREP)return;
var p=location.pathname,q=location.search;
if(/en-preparation\.html$/.test(p))return;
/* Exception : la demande de réservation de l'appartement F3 venant du Léon Hotel reste ouverte. */
if(/reservation\.html$/.test(p)&&/[?&]chambre=f3(&|$)/.test(q))return;
location.replace('en-preparation.html');
})();

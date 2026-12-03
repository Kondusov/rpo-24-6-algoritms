function backpack(obem,items){
    let rukzak= [];
    let predmets = items.sort((a, b) => b - a); // [7,5,4,3,2]
    for(i=0; i< predmets.length; i++){
        while(predmets[i] <= obem){
            rukzak.push(predmets[i]);
            obem -= predmets[i];
            if(obem == 0) return rukzak;
        }
    }
    return console.log('рюкзак не полон, осталось :'+obem+' литров. В рюкзаке '+rukzak);
}
console.log(backpack(20,[4,2,5,3,7]));
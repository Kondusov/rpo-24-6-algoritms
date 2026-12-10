function hashTable(key,value,table = {}){
   if(key in table){
    console.log('Данный ключ уже существует - '+key+ ' = '+table[key]);
    return false;
   }else{
       table[key] = value;
       return table;
   }
}

let arr1 = {'первый': 'first', 'второй' : 'second'};
console.log(hashTable('третий', 'third', arr1));
console.log(hashTable('третий', 'third'));
console.log(hashTable('второй', 'third', arr1));
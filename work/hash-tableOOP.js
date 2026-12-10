class HashTable{
    constructor(table = {}){
        this.table = table;
    }
    add(key,value){
        if(key in this.table){
            console.log('Данный ключ уже существует - '+key+ ' = '+this.table[key]);
            return false;
        }else{
            return this.table[key] = value;
    }
    }
    get(key){
        return this.table[key];
    }
    show(){
        return this.table;
    }
}

let arr1 = {'первый': 'first', 'второй' : 'second'};
let table = new HashTable(arr1);

console.log(table.add('третий', 'third'));
console.log(table.get('третий'));
console.log(table.show());
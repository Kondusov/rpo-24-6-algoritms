function balanceString(text){
    text = text.split('');
    let flag = 0;
    for(i=0; i<text.length; i++){
        if(text[i] == '(') flag++;
        if(text[i] == ')') flag--;
        if(flag<0) return 'Дисбаланс';
    }
    return flag==0? 'balanse': 'disbalance';
}

let string1 = 'Текст со скобками (для проверки)'; // баланс
let string2 = 'Текст со скобками (для проверки'; // дисбаланс
let string3 = 'Текст со скобками для проверки)'; // дисбаланс
let string4 = 'Текст со скобками ) для проверки'; // дисбаланс
console.log(balanceString(string1));
console.log(balanceString(string2));
console.log(balanceString(string3));
console.log(balanceString(string4));
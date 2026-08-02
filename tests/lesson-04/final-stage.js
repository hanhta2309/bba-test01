const numbers = [];
for (let i=1; i < 101; i++){
        numbers.push(i);
    };
console.log(numbers)

function findPairsDivisibleBy17(){
    let count = 0;
    let pairs = [];
    for (let i = 0; i < numbers.length; i++){
        for (let j = i; j< numbers.length; j++){
            if ((numbers[i]+numbers[j])%17 ===0) {
                count = count + 1;
                pairs.push([numbers[i],numbers[j]])
                total = numbers[i]+ numbers[j]
                console.log(`(${numbers[i]},${numbers[j]}) = ${total}`)
            }
        }
    }
    //console.log(pairs);
    console.log(`\nTổng cộng: ${count} cặp`);
};

findPairsDivisibleBy17();
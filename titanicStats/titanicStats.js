import fs from 'node:fs';

fs.readFile('./train.csv', 'utf8', (err, data) => {
    if (err) {
        console.error(err);
    } else {
        const res = data.split('\n');
        res.splice(0, 1);

        const passengers = res
            .filter(item => item.trim() !== '')
            .map(item => {

                const name = item.slice(item.indexOf('\"'), item.lastIndexOf('\"') + 1)
                const res = item.split(name)
                const first = res[0].split(',')
                const last = res[1].split(',')

                return {
                    id: first[0],
                    survived: +first[1] ? true : false,
                    pClass: +first[2],
                    name: name,
                    sex: last[1],
                    age: +last[2],
                    fare: +last[6],
                }
            })

        function getAverageFaresForClass(passengers, classNumber) {
            const res = passengers.filter(item => item.pClass === classNumber);
            return res.reduce((acc, item) => acc + item.fare, 0) / res.length;
        }

        const totalFares = passengers.reduce((acc, curr) => acc + +curr.fare, 0)
        const totalSurvived = passengers.filter(item => item.survived)
        const totalNonSurvived = passengers.filter(item => !item.survived)

        console.log("Total fares:", totalFares)
        console.log("Average fare for 1 class:", getAverageFaresForClass(passengers, 1))
        console.log("Average fare for 2 class:", getAverageFaresForClass(passengers, 2))
        console.log("Average fare for 3 class:", getAverageFaresForClass(passengers, 3))
        console.log("Total quantity of survived and non survived passengers:", totalSurvived.length)
        console.log("\t- women:", totalSurvived.filter(item=> (item.sex === "female" && item.age >= 18) ).length)
        console.log("\t- men:", totalSurvived.filter(item=> (item.sex === "male" && item.age >= 18)).length)
        console.log("\t- children:", totalSurvived.filter(item=> item.age < 18).length)
        console.log("Total quantity of non survived passengers:", totalNonSurvived.length)
        console.log("\t- women:", totalNonSurvived.filter(item=> (item.sex === "female" && item.age >= 18) ).length)
        console.log("\t- men:", totalNonSurvived.filter(item=> (item.sex === "male" && item.age >= 18)).length)
        console.log("\t- children:", totalNonSurvived.filter(item=> item.age < 18).length)
    }
})
type Workshop = {
 title: string;
 seats: number;
 minutes: number;
 isOpen: boolean;};

const sessions: Workshop[] = [
 { title: "Глина", seats: 4, minutes: 45, isOpen: true },
 { title: "Свет", seats: 2, minutes: 30, isOpen: false },
 { title: "Бумага", seats: 2, minutes: 30, isOpen: true },];

function canBook(item: Workshop, people: number, limit: number): boolean{
    if ((item.isOpen) && (item.seats >= people) && (item.minutes <= limit)){return true}
    return false }

function listOptions(items: Workshop[], people: number, limit: number): string[]{
    let res: string[] = []
    for (const ses of items) {
        if (canBook(ses,people,limit)){
            res.push(ses.title)}}
    return res}

console.log(listOptions(sessions,2,45))    
console.log(listOptions(sessions,4,45))   
console.log(listOptions(sessions,2,30))   
console.log(listOptions(sessions,5,90))   
console.log(listOptions(sessions,1,29))   
console.log(listOptions([],2,45))   
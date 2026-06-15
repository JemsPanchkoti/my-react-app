
function List(){
    
    const fruits = [{id: 1 ,name :"apples", calories: 95}
        ,{id: 2,name: "banana", calories: 65}
        ,{id:3,name: "orange", calories: 45}
        ,{id:4,name: "coconut", calories: 90}
        ,{id:5,name: "pineapple", calories:100}];
        /*SORTING FUCNTION*/
    /*sorting array by their name(in lexigraphical order
    fruits.sort((a, b) => a.name.localeCompare(b.name));*/
    /*sorting array by their name reversal(in lexigraphical order
    fruits.sort((a, b) => b.name.localeCompare(a.name));*/
    /*sorting array by their calories(numerical)
    fruits.sort((a, b)=> a.calories - b.calories);
    */

    /*filtering objects with criterias*/

    const lowCalFruits = fruits.filter(fruit => fruit.calories<100);
    /*map=maps selects every element in the array and converts it into UI elements*/
    const listItems=lowCalFruits.map(lowCalFruit => <li key={lowCalFruit.id}>{lowCalFruit.name}: &nbsp;<b>{lowCalFruit.calories}</b></li>);
   return(<ol>{listItems}</ol>);
}
export default List
/*&nbsp=a non breaking space character*/
/* for every fruit(in the fruits array) => (do this)<li>{fruits}</li>*/
/*sorting array analogy is simple
suppose [j,k] and the sorting function of sort((a, b)=> a.localeCompare(b)
this fucntion checks if the substration of j and k results in positive negative or equal value, if positive k comes ahead if not j comes ahead and here in this example as its 'j-k' which is technically '10 - 11' results in negative so j stays infront and well if you wanted it in reverse you simple compare b with a which will result in k-j thats negative so k stays in infront) */
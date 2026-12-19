function findIndexWhile(values, target) {
  let index = 0;
  while (index < values.length && values[index] !== target) index++;
  return index < values.length ? index : -1;
}

function firstGreaterThan(values, target) {
  let index = 0;
  while (index < values.length && values[index] <= target) index++;
  return index < values.length ? { value: values[index], index } : null;
}

function firstEven(values) {
  let index = 0;
  while (index < values.length && values[index] % 2 !== 0) index++;
  return index < values.length ? values[index] : null;
}

const numbers = [11, 13, 4, 15, 20, 4, 11];
console.log("Index of 20:", findIndexWhile(numbers, 20));
console.log("First value above 15:", firstGreaterThan(numbers, 15));
console.log("First even value:", firstEven(numbers));

var mergeTwoNodes = function(list1, list2){
  let dummy = new ListNode(0);
  let current = dummy;

  while(list1 !== null && list2 !== null){
    if(list1 <= list2){
      current.next = list1;
      list1 = list1.next;
    }else{
      current.next = list2;
      list2 = list2.next;
    }

    current = current.next;
  }
  if(list1 !== null){
    current.next = list1;
  }else{
    current.next = list2
  }

  return dummy.next;
}
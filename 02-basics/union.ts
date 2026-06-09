let score: number | string =33; 
type user = {
  name: string,
  id: Number
}
type admin={
  adminname: string,
  id: Number
}
let sanpo:user | admin;
sanpo={
  name:'sanpo',
  id:34
}
sanpo={
  adminname:'sanpo',
  id:45
}
const data3: (string|number)[]=['1',2,3];

let seatAllotment:"aisle" | "middle";
seatAllotment="window";
export{};
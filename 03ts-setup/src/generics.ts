function drink<T>(val:T):T{
  return val;
}
//with arrays
function getSearchProd<T>(products: T[]):T[]{
  return products;
}
const getMoreSearchProd = <T>(products: T[]):T[]=>{
  return products;
}

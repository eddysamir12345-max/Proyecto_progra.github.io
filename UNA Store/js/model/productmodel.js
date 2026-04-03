const ProductModel=(()=>{
    const API_URL='https://fakestoreapi.com/products';
    let _products=[];

    const fetchAll= async ()=>{
        const response=await fetch(API_URL);
        if(!response.ok) throw new Error('Error al conectarse al API');
        _products=await response.json();
        return _products;
    }
    const getAll=()=> _products;

    const getById=(id)=>{return _products.find(p=>p.id===id)}

    return {
        /** fetchAll, getAll, getById, search, create, delete */
        fetchAll,
        getAll,
        getById
    }
})();
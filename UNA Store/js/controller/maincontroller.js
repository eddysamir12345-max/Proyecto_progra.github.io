const MainController=(()=>{
    const state={
        selectedId:null,
        currentModule:'products'
    }
    const init=async ()=>{
        /**Handlers */
        const _onNavChange=(module)=>{
            state.currentModule=module;
            ProductView.setActiveNav(module);
            if(module==='products'){
                state.selectedId=null;
                ProductView.renderList(ProductModel.getAll(),null);
                ProductView.toggleAside(true);
                ProductView.renderEmpty();
            }else{
                ProductView.renderModule(module);
                ProductView.toggleAside(false);
            }
        
        }
        const _onProductSelect=(id)=>{
            state.selectedId=id
            const product=ProductModel.getById(id)
            if(!product) return;
            ProductView.renderDetail(product);

        }

        ProductView.bindNav(_onNavChange);
        ProductView.bindSelect(_onProductSelect);

        ProductView.renderSkeletons();
        ProductView.renderEmpty();
        try{
            const products=await ProductModel.fetchAll();
            ProductView.renderList(products,state.selectedId);
        }catch(error){
            /**Renderizar el error */
        }


        

    }
    return {init}
})()
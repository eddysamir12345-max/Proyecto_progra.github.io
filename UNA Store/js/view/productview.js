const ProductView=(()=>{
    const productList=document.getElementById('product-list');
    const mainContent=document.getElementById('main-content');
    const counter=document.getElementById('counter');
    const searchInput=document.getElementById('search-input');
    const navLinks=document.querySelectorAll('nav ul li a');

    /**Callback (observable que manejara el controller) */
    let onSelectCallback=null;
    let onSearchCallback=null;
    let onClickNavCallback=null;

    /**Renders */
    const renderSkeletons=()=>{
        productList.innerHTML=Array.from({length:8}).map(()=>`
            <div class="skeleton-item">
                <div class="sk-img">
                </div>
                <div class="sk-lines">
                    <div class="sk-line"></div>
                    <div class="sk-line short"></div>
                </div>
            </div>
        `).join('')
    }
    const renderList=(products,selectedId=null)=>{
        counter.textContent=products.length;
        if(!products.length){
            productList.innerHTML=`
            <p>Sin productos a listar!</p>
            `;
        }
        productList.innerHTML=products.map(p=>`
            <div class="product-item ${selectedId===p.id? 'active':''}"
                data-id="${p.id}"
                role="button"
                tabindex="0"
                aria-label="Ver detalle de ${p.title}"
            >
                <img src="${p.image}" alt="${p.title}" loading="lazy"/>
                <div class="product-item-info">
                    <div class="product-item-info-name">${p.title}</div>
                    <div class="product-item-info-price">$${p.price.toFixed(2)}</div>
                </div>
            </div>
            `).join('')
        productList.querySelectorAll('.product-item').forEach(
            e=>{
                e.addEventListener('click',()=>onSelectCallback?.(Number(e.dataset.id)));
                e.addEventListener('keydown',k=>{
                    if(k.key==='Enter' || k.key===' ') onSelectCallback?.(Number(e.dataset.id))
                })
            }
        )

    }
    /**Renderizar producto en main-content */
    const renderDetail=(product)=>{
        mainContent.innerHTML=`
            <article class="detail-card">
                <div class="detail-body">
                    <div class="detail-body-img"><img src="${product.image}" /></div>
                    <div class="detail-id">ID #${product.id}</div>
                    <h1 class="detail-title">${product.title}</h1>
                    <div class="detail-meta">
                        <span class="detail-price">$${product.price.toFixed(2)}</span>
                        <span class="detail-count"><i class="fa-solid fa-box"></i> ${product.rating.count} ventas</span>
                        
                    </div>
                    <div class="detail-divider"></div>
                    <div class="detail-desc-label">Descripción</div>
                    <p class="detail-desc">${product.description}</p>                    
                </div>
                <div class="detail-actions">
                    <button class="btn btn-primary">
                        <i class="fa-solid fa-cart-arrow-down"></i>
                    </button>
                    <button class="btn btn-outline">
                        <i class="fa-solid fa-heart"></i>
                    </button>
                </div>
            </article>
        `;
    }
    
    /**Renderizar en main-content para espacio vacio */
    const renderEmpty=()=>{
        mainContent.innerHTML=`
            <div class="empty-state">
                <i class="fa-solid fa-store icon-xxl"></i>
                <h3>Seleccione un producto del panel</h3>
            </div>
        `;
    }

    /**Renderizar error  */

    /**Renderizar modulos */

    const renderModule=(module)=>{
        const config={
            users:{
                icon:'<i class="fa-solid fa-user"></i>',
                title:'Modulo de usuario',
                desc:'Administracion de los usuarios'
            },
            cart:{
                icon:'<i class="fa-solid fa-cart-arrow-down"></i>',
                title:'Carrito de compras',
                desc:'Finalizacion de la compra'
            }
        }
        const m=config[module]
        mainContent.innerHTML=`
            <div class='module-placeholder'>
                <div class="module-icon">${m.icon}</div>
                <h2>${m.title}</h2>
                <p>${m.desc}</p>
            </div>
        `
    }
   
    /**Metodo para enlazar los callback */
    const bindSelect=(callback)=>{
        onSelectCallback=callback;
    }
    const bindNav=(callback)=>{
        onClickNavCallback=callback;
        navLinks.forEach(link=>{
            link.addEventListener('click',e=>{
                e.preventDefault();
                onClickNavCallback?.(link.dataset.module);
            })
        })
    }

    const toggleAside = (visible) => {
        const aside = document.getElementById('aside');
        aside.style.display = visible ? '' : 'none';
    };

    
    const setActiveNav = (module) => {
        navLinks.forEach(l => {
        l.classList.toggle('active', l.dataset.module === module);
        });
    };

     /**Retornar todos los objetos de la vista */
    return{
        renderSkeletons,
        renderList,
        renderDetail,
        renderEmpty,
        renderModule,
        bindNav,
        bindSelect,
        toggleAside,
        setActiveNav
    }
})();
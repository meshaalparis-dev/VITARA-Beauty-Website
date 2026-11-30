const Store = {
 get(key, fallback=[]){try{return JSON.parse(localStorage.getItem("vitara_"+key)) ?? fallback}catch{return fallback}},
 set(key,value){localStorage.setItem("vitara_"+key,JSON.stringify(value))},
 cart(){return this.get("cart",[])}, wishlist(){return this.get("wishlist",[])},
 addCart(id,qty=1){let c=this.cart(),item=c.find(x=>x.id===id);item?item.qty+=qty:c.push({id,qty});this.set("cart",c)},
 addWish(id){let w=this.wishlist();if(!w.includes(id))w.push(id);this.set("wishlist",w)},
 removeWish(id){this.set("wishlist",this.wishlist().filter(x=>x!==id))},
 updateQty(id,qty){let c=this.cart().map(x=>x.id===id?{...x,qty}:x).filter(x=>x.qty>0);this.set("cart",c)},
 removeCart(id){this.set("cart",this.cart().filter(x=>x.id!==id))}
};

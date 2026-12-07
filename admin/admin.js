const storageKey = "jelajahJogjaAdminProducts";
const initialProducts = [
  {id:"P001",name:"Paket Jelajah Prambanan",category:"Paket Wisata",price:250000,stock:18,status:"Aktif",description:"Tur area Candi Prambanan bersama pemandu."},
  {id:"P002",name:"Pagi di Hutan Pinus Mangunan",category:"Tur Alam",price:185000,stock:12,status:"Aktif",description:"Perjalanan pagi di kawasan Mangunan."},
  {id:"P003",name:"Petualangan Goa Pindul",category:"Tur Alam",price:320000,stock:4,status:"Aktif",description:"Paket susur gua dengan pemandu lokal."},
  {id:"P004",name:"Tur Budaya Keraton",category:"Pengalaman Budaya",price:175000,stock:36,status:"Aktif",description:"Tur pengenalan sejarah dan budaya keraton."},
  {id:"P005",name:"Senja di Parangtritis",category:"Paket Wisata",price:210000,stock:0,status:"Draft",description:"Paket wisata sore di kawasan Parangtritis."}
];

function readProducts(){
  try { const saved=JSON.parse(localStorage.getItem(storageKey)); return Array.isArray(saved)?saved:initialProducts; }
  catch { return initialProducts; }
}
function writeProducts(products){ localStorage.setItem(storageKey,JSON.stringify(products)); }
function rupiah(value){ return new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(Number(value)||0); }
function safe(value){ return String(value??"").replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char])); }
function productRow(product){
  const badge=product.status==="Aktif"?"badge-active":"badge-draft";
  return `<tr data-product-id="${safe(product.id)}"><td><div class="product-name"><span class="product-thumb">◇</span>${safe(product.name)}</div></td><td>${safe(product.category)}</td><td>${rupiah(product.price)}</td><td>${Number(product.stock)||0}</td><td><span class="badge ${badge}">${safe(product.status)}</span></td><td><div class="action-group"><a class="action-button" href="edit-produk.html?id=${encodeURIComponent(product.id)}">Edit</a><button class="action-button delete" type="button" data-delete="${safe(product.id)}">Hapus</button></div></td></tr>`;
}

let products=readProducts();
const table=document.getElementById("product-table");
const dashboardTable=document.getElementById("dashboard-products");
function renderProductTable(target,items){
  if(!target)return;
  target.innerHTML=items.length?items.map(productRow).join(""):`<tr><td colspan="6">Belum ada produk yang cocok.</td></tr>`;
  target.querySelectorAll("[data-delete]").forEach(button=>button.addEventListener("click",()=>{
    const product=products.find(item=>item.id===button.dataset.delete);
    if(!product||!window.confirm(`Hapus produk “${product.name}” dari katalog demo?`))return;
    products=products.filter(item=>item.id!==button.dataset.delete);writeProducts(products);renderAll();
  }));
}
function renderAll(){
  const query=(document.getElementById("product-search")?.value||"").trim().toLocaleLowerCase("id-ID");
  const filtered=products.filter(item=>`${item.name} ${item.category}`.toLocaleLowerCase("id-ID").includes(query));
  renderProductTable(table,filtered);
  renderProductTable(dashboardTable,products.slice(0,4));
  const count=document.getElementById("table-count");if(count)count.textContent=`Menampilkan ${filtered.length} dari ${products.length} produk`;
  const total=document.getElementById("total-products");if(total)total.textContent=products.length;
  const active=document.getElementById("active-products");if(active)active.textContent=products.filter(item=>item.status==="Aktif").length;
  const low=document.getElementById("low-stock");if(low)low.textContent=products.filter(item=>Number(item.stock)<=5).length;
}
renderAll();
document.getElementById("product-search")?.addEventListener("input",renderAll);

const form=document.getElementById("product-form");
if(form){
  const mode=form.dataset.mode;
  const id=new URLSearchParams(location.search).get("id");
  const current=mode==="edit"?products.find(item=>item.id===id):null;
  if(mode==="edit"){
    if(!current){form.innerHTML=`<p class="muted">Produk tidak ditemukan.</p><a class="button button-primary" href="produk.html">Kembali ke daftar produk</a>`;}
    else for(const [key,value] of Object.entries(current)){const field=form.elements.namedItem(key);if(field)field.value=value;}
  }
  form.addEventListener("submit",event=>{
    event.preventDefault();
    const fields=new FormData(form);
    const product={id:current?.id||`P${Date.now()}`,name:fields.get("name").trim(),category:fields.get("category"),price:Number(fields.get("price")),stock:Number(fields.get("stock")),status:fields.get("status"),description:fields.get("description").trim()};
    products=current?products.map(item=>item.id===current.id?product:item):[product,...products];
    writeProducts(products);location.href="produk.html";
  });
}

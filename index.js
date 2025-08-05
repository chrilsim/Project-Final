 function toggleOptions() {
    const countrylist = document.getElementById('countrylist');
    countrylist.style.display = countrylist.style.display === "none" ? "block" : "none";
    }
                
    function selectOption(flagSrc, code) {
    const selected = document.getElementById('selectedCountry');
    selected.innerHTML = `<img src="${flagSrc}" alt="Flag"> &nbsp; ${code}`;
    document.getElementById('countrylist').style.display = 'none';
    }
                
    document.addEventListener('click', function(e) {
    const container = document.getElementById('selectedCountry');
    const list = document.getElementById('countrylist');
    if (!container.contains(e.target) && !list.contains(e.target)) {
    list.style.display = 'none';
    }});

 function items1() {
    const feature = document.getElementById("feature");
    const comtain = document.getElementById("comtain");
    const sidebar = document.getElementById("sidebar");
    const intiem1 = document.getElementById("intiem1");
    const item2 = document.getElementById("item2");
    const item3 = document.getElementById("item3");
    const info_feature1 = document.getElementById("info_feature1");
    const info_feature2 = document.getElementById("info_feature2");
    const info_feature3 = document.getElementById("info_feature3");
    const underitem1 = document.getElementById("underitem1");
    const underitem2 = document.getElementById("underitem2");
    const Under1_info_feature3 = document.getElementById("Under1_info_feature3");
    const Under2_info_feature3 = document.getElementById("Under2_info_feature3");
     const Under3_info_feature3 = document.getElementById("Under3_info_feature3");
    const underitem13= document.getElementById("underitem3");

    feature.style.display = "block";
    feature.style.transition = "1s";
    comtain.style.display = "none";
    sidebar.style.display = "none";
    intiem1.classList.add("Addclass");
    item2.classList.remove("Addclass");
    item3.classList.remove("Addclass");
    info_feature1.style.display = "block";
    info_feature2.style.display = "none";
    info_feature3.style.display = "none";
    underitem1.classList.remove("Addclass");
    Under1_info_feature3.style.display='none';
    underitem2.classList.remove("Addclass");
    Under2_info_feature3.style.display='none';
    underitem13.classList.remove("Addclass");
     Under3_info_feature3.style.display='none';
  }

function  item2() {
    const sidebar = document.getElementById("sidebar");
    const feature = document.getElementById("feature");
    const info_feature1 = document.getElementById("info_feature1");
    const info_feature2 = document.getElementById("info_feature2");
    const info_feature3 = document.getElementById("info_feature3");
    const comtain = document.getElementById("comtain");
    const item2 = document.getElementById("item2");
    const intiem1 = document.getElementById("intiem1");
    const item3 = document.getElementById("item3");
    const underitem1 = document.getElementById("underitem1");
    const underitem2 = document.getElementById("underitem2");
    const Under1_info_feature3 = document.getElementById("Under1_info_feature3");
    const Under2_info_feature3 = document.getElementById("Under2_info_feature3");
     const Under3_info_feature3 = document.getElementById("Under3_info_feature3");
    const underitem3= document.getElementById("underitem3");

    sidebar.style.display = "none";
    feature.style.display = "block";
    intiem1.classList.remove("Addclass");
    item2.classList.add("Addclass");
    item3.classList.remove("Addclass");
    info_feature1.style.display = "none";
    info_feature2.style.display = "block";
    info_feature3.style.display = "none";
    comtain.style.display = "none";
    underitem1.classList.remove("Addclass");
    Under1_info_feature3.style.display='none';
    underitem2.classList.remove("Addclass");
    Under2_info_feature3.style.display='none';
    underitem3.classList.remove("Addclass");
     Under3_info_feature3.style.display='none';
  }

 function item3() {
    const sidebar = document.getElementById("sidebar");
    const feature = document.getElementById("feature");
    const info_feature1 = document.getElementById("info_feature1");
    const info_feature2 = document.getElementById("info_feature2");
    const info_feature3 = document.getElementById("info_feature3");
    const comtain = document.getElementById("comtain");
    const item2 = document.getElementById("item2");
    const intiem1 = document.getElementById("intiem1");
    const item3 = document.getElementById("item3");
    const underitem1 = document.getElementById("underitem1");
    const underitem2 = document.getElementById("underitem2");
    const Under1_info_feature3 = document.getElementById("Under1_info_feature3");
    const Under2_info_feature3 = document.getElementById("Under2_info_feature3");
     const Under3_info_feature3 = document.getElementById("Under3_info_feature3");
      const underitem3= document.getElementById("underitem3");

    sidebar.style.display = "none";
    feature.style.display = "block";
    intiem1.classList.remove("Addclass");
    item2.classList.remove("Addclass");
    item3.classList.add("Addclass");
    info_feature1.style.display = "none";
    info_feature2.style.display = "none";
    info_feature3.style.display = "block";
    comtain.style.display = "none";
    underitem1.classList.remove("Addclass");
     Under1_info_feature3.style.display='none';
     underitem2.classList.remove("Addclass");
     Under2_info_feature3.style.display='none';
    underitem3.classList.remove("Addclass");
     Under3_info_feature3.style.display='none';
  }

 function  underitem1() {
    const sidebar = document.getElementById("sidebar");
    const feature = document.getElementById("feature");
    const info_feature1 = document.getElementById("info_feature1");
    const info_feature2 = document.getElementById("info_feature2");
    const info_feature3 = document.getElementById("info_feature3");
    const Under1_info_feature3 = document.getElementById("Under1_info_feature3");
    const Under2_info_feature3 = document.getElementById("Under2_info_feature3");
     const Under3_info_feature3 = document.getElementById("Under3_info_feature3");
    const comtain = document.getElementById("comtain");
    const item2 = document.getElementById("item2");
    const intiem1 = document.getElementById("intiem1");
    const item3 = document.getElementById("item3");
    const underitem1 = document.getElementById("underitem1");
     const underitem2 = document.getElementById("underitem2");
       const underitem3= document.getElementById("underitem3");
    sidebar.style.display = "none";
    feature.style.display = "block";
    intiem1.classList.remove("Addclass");
    item2.classList.remove("Addclass");
    item3.classList.remove("Addclass");
    info_feature1.style.display = "none";
    info_feature2.style.display = "none";
    info_feature3.style.display = "none";
    comtain.style.display = "none";
    underitem1.classList.add("Addclass");
    underitem2.classList.remove("Addclass");
    Under1_info_feature3.style.display='block'
    Under2_info_feature3.style.display='none';
    underitem3.classList.remove("Addclass");
     Under3_info_feature3.style.display='none';

  }
 function  underitem2() {
    const sidebar = document.getElementById("sidebar");
    const feature = document.getElementById("feature");
    const info_feature1 = document.getElementById("info_feature1");
    const info_feature2 = document.getElementById("info_feature2");
    const info_feature3 = document.getElementById("info_feature3");
    const Under1_info_feature3 = document.getElementById("Under1_info_feature3");
    const Under2_info_feature3 = document.getElementById("Under2_info_feature3");
     const Under3_info_feature3 = document.getElementById("Under3_info_feature3");
    const comtain = document.getElementById("comtain");
    const item2 = document.getElementById("item2");
    const intiem1 = document.getElementById("intiem1");
    const item3 = document.getElementById("item3");
    const underitem2 = document.getElementById("underitem2");
    const underitem1 = document.getElementById("underitem1");
      const underitem3= document.getElementById("underitem3");
    sidebar.style.display = "none";
    feature.style.display = "block";
    intiem1.classList.remove("Addclass");
    item2.classList.remove("Addclass");
    item3.classList.remove("Addclass");
    info_feature1.style.display = "none";
    info_feature2.style.display = "none";
    info_feature3.style.display = "none";
    comtain.style.display = "none";
    underitem2.classList.add("Addclass");
    underitem1.classList.remove("Addclass");
    Under1_info_feature3.style.display='none';
    Under2_info_feature3.style.display='block';
    underitem3.classList.remove("Addclass");
    Under3_info_feature3.style.display='none';

    
  }
 function  underitem3() {
    const sidebar = document.getElementById("sidebar");
    const feature = document.getElementById("feature");
    const info_feature1 = document.getElementById("info_feature1");
    const info_feature2 = document.getElementById("info_feature2");
    const info_feature3 = document.getElementById("info_feature3");
    const Under1_info_feature3 = document.getElementById("Under1_info_feature3");
    const Under2_info_feature3 = document.getElementById("Under2_info_feature3");
    const Under3_info_feature3 = document.getElementById("Under3_info_feature3");
    const comtain = document.getElementById("comtain");
    const item2 = document.getElementById("item2");
    const intiem1 = document.getElementById("intiem1");
    const item3 = document.getElementById("item3");
    const underitem2 = document.getElementById("underitem2");
    const underitem1 = document.getElementById("underitem1");
    const underitem3= document.getElementById("underitem3");

    sidebar.style.display = "none";
    feature.style.display = "block";
    intiem1.classList.remove("Addclass");
    item2.classList.remove("Addclass");
    item3.classList.remove("Addclass");
    info_feature1.style.display = "none";
    info_feature2.style.display = "none";
    info_feature3.style.display = "none";
    comtain.style.display = "none";
    underitem2.classList.remove("Addclass");
    underitem1.classList.remove("Addclass");
    underitem3.classList.add("Addclass");
    Under1_info_feature3.style.display='none';
    Under2_info_feature3.style.display='none';
    Under3_info_feature3.style.display='block';
    
  }

  
function  myback(){
         feature.style.display="none";
         comtain.style.display="block";
        sidebar.style.display="block";
    }   
function QTYb(btn) {
    const container = btn.closest('.info-feature');
    const qtySpan = container.querySelector('.MYQTY');
    let qty = parseInt(qtySpan.innerText) || 0;
    qty++;
    qtySpan.innerText = qty;
    updatePriceSale(container);
}

function QTYminus(btn) {
    const container = btn.closest('.info-feature');
    const qtySpan = container.querySelector('.MYQTY');
    let qty = parseInt(qtySpan.innerText) || 0;
    if (qty > 1) {
        qty--;
        qtySpan.innerText = qty;
        updatePriceSale(container);
    }
}

function updatePriceSale(container) {
    const qty = parseInt(container.querySelector('.MYQTY').innerText) || 0;
    const priceText = container.querySelector('.Price').innerText.replace('$', '').trim();
    const price = parseFloat(priceText) || 0;
    const total = qty * price;
    container.querySelector('.PriceSale').innerText = `$${total.toFixed(2)}`;

    const discountText = container.querySelector('.Descount').innerText.replace('$', '').trim();
    const discount = parseFloat(discountText) || 0;
    const subtotal = total + discount;
    container.querySelector('.Subtotal').innerText = `$${subtotal.toFixed(2)}`;

    const shippingText = container.querySelector('.Shopping').innerText.replace('$', '').trim();
    const shipping = parseFloat(shippingText) || 0;
    const grandTotal = subtotal + shipping;
    container.querySelector('.MYtotal').innerText = `$${grandTotal.toFixed(2)}`;
}

    //------------------slider---------------

     const track = document.querySelector('.carousel-track');
        const prevButton = document.querySelector('.prev');
        const nextButton = document.querySelector('.next');
        const dots = document.querySelectorAll('.dot');
        const items = document.querySelectorAll('.carousel-item');
        const totalSlides = items.length;
        let index = 0;
        function moveSlide(newIndex) {
            index = newIndex;
            if (index >= totalSlides) index = 0;
            if (index < 0) index = totalSlides - 1;
            track.style.transform = `translateX(-${index * 100}%)`;
            updateDots();
        }
        let autoScrollInterval = setInterval(() => moveSlide(index + 1), 3000);
        nextButton.addEventListener('click', () => {
            clearInterval(autoScrollInterval);
            moveSlide(index + 1);
            autoScrollInterval = setInterval(() => moveSlide(index + 1), 3000);
        });

        prevButton.addEventListener('click', () => {
            clearInterval(autoScrollInterval);
            moveSlide(index - 1);
            autoScrollInterval = setInterval(() => moveSlide(index + 1), 3000);
        });
        dots.forEach((dot) => {
            dot.addEventListener('click', (e) => {
                clearInterval(autoScrollInterval);
                moveSlide(parseInt(e.target.dataset.index));
                autoScrollInterval = setInterval(() => moveSlide(index + 1), 3000);
            });
        });
        function updateDots() {
            dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === index);
            });
        }
        updateDots();
//---------------dakmode------------------
 const darkModeToggle = document.getElementById('display');
        const body = document.body;

        if (localStorage.getItem('darkMode') === 'enabled') {
            body.classList.add('dark-mode');
            darkModeToggle.checked = true;
        }
        darkModeToggle.addEventListener('change', function () {
            if (this.checked) {
                body.classList.add('dark-mode');
                localStorage.setItem('darkMode', 'enabled');
            } else {
                body.classList.remove('dark-mode');
                localStorage.setItem('darkMode', 'disabled');
            }
        });

//------------manu-------------------

 const product_you = document.getElementById("productyou");
         const Amount = document.getElementById("Amount");
         const show_blog = document.getElementById("show_blog");
         const Reveiw_show = document.getElementById("Reveiw_show");
         const show_payment = document.getElementById("show_payment");
         const orders_show = document.getElementById("orders_show");
         const Add_To_Wishist=document.getElementById("Add_To_Wishist");
        function To_Wishist(){
                            
            Add_To_Wishist.style.width="100%";
        }
        function back_wishist(){
             Add_To_Wishist.style.width="0";
        }
            function productYou() {
            product_you.style.width = "100%";
            }
            function productBack(){
                product_you.style.width = "0";
            }
            function AmountYou(){
                Amount.style.width="100%";
            }
            function AmountBack(){
                Amount.style.width="0";
            }
            function Bolg(){
                show_blog.style.width="100%";
            }
            function BlogBack(){
                show_blog.style.width="0";
            }
            function Reveiw(){
                Reveiw_show.style.width="100%";
            }
            function Back_Reveiw(){
                Reveiw_show.style.width="0";
            }
            function Payment(){
                show_payment.style.width="100%";
            }
            function back_payment(){
                show_payment.style.width="0";
            }
            function MyOrders_Cart(){
                orders_show.style.width="100%";
            }
            function back_order(){
                orders_show.style.width="0";
            }
            function pay() {
            const Address = document.getElementById("Address").value.trim(); 

                if (Address === "") {
                    alert("Please input your shopping address!");
                } else {
                    setTimeout(() => {
                        alert("Your payment was successful!");
                    }, 10); 
                    show_payment.style.width="0";
                }
            }
//------------------checkbox---------------
  function togglePostContent() {
        const postContent = document.getElementById('postContent');
        const checkbox = document.getElementById('add_to_you_post');
        const show1 = document.getElementById('show1');
        const back = document.getElementById('back');
        show1.style.transition = 'opacity 1s';
        postContent.style.display = checkbox.checked ? 'block' : 'none';
        if (!checkbox.checked) {
            show1.style.display = 'block';
            setTimeout(() => {
            show1.style.width = '0';
            }, 1000); 
        } else {
            show1.style.width = '0';
            setTimeout(() => {
            show1.style.width = '0';
                }, 1000); 
                    }}
        function back(){
            postContent.style.width="0";
            show1.style.width="400px"
        }
        function Add(){
            postContent.style.width='400px'
            show1.style.width="0"
        }

//------------add to chart-----------------

function AddToChart() {
                                                                        
                                                                    
        alert("You added to cart successfully!");
        alert=='ok';
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => modal.style.display = 'none');
        setTimeout(() => {
            modals.forEach(modal => modal.style.display = 'block'
            );
        }, 200);
        const productReports = document.querySelectorAll('.product-report');
        productReports.forEach(report => {
            report.style.margin= 'auto';
        });
        window.history.back();
        if(alet==true){
            order_items.textContent= order
}};

function UpdateTotal() {
        const order_items = document.querySelectorAll(".order_item");
        let Total = 0;
        order_items.forEach(item => {
        const price = parseFloat(item.dataset.price) ;
        const qty = parseInt(item.querySelector(".qty").value) ;
        Total += price * qty;
        });
            document.getElementById("Total").textContent = Total.toFixed(2);
            document.querySelectorAll(".qty").forEach(input =>{
            input.addEventListener('click',UpdateTotal);
        });
        document.querySelectorAll('.remove-btn').forEach(button => {
            button.addEventListener('click', function () {
            const item = this.closest('.order_item');
            item.remove();
            UpdateTotal();
        });
    });
}       
         UpdateTotal();

document.querySelectorAll('.photo-product-in').forEach(container => {
    const mainImages = container.querySelectorAll('.main-photo img');
    const thumbnails = container.querySelectorAll('.tral-photo img');

    mainImages.forEach(img => {
        img.style.display = img.id === 'img1' ? 'block' : 'none';
    });
    thumbnails.forEach((thumb, index) => {
        thumb.addEventListener('click', () => {
            mainImages.forEach(img => img.style.display = 'none');
            if (mainImages[index]) {
                mainImages[index].style.display = 'block';
            }
            thumbnails.forEach(t => t.classList.remove('imgborder'));
            thumb.classList.add('imgborder');
        });
    });
});

const setins_rigth1=document.getElementById('setins_rigth1');
const setins_rigth2=document.getElementById('setins_rigth2');
const seting_rigth3=document.getElementById('seting_rigth3');
const seting_rigth4=document.getElementById('seting_rigth4');
const seting_rigth5=document.getElementById('seting_rigth5');

function Account(){
 setins_rigth1.style.display='block';
 setins_rigth2.style.display='none';
 seting_rigth3.style.display='none';
 seting_rigth4.style.display='none';
 seting_rigth5.style.display='none';
}
function Financail(){
 setins_rigth1.style.display='none';
 setins_rigth2.style.display='block';
 seting_rigth3.style.display='none';
 seting_rigth4.style.display='none';
 seting_rigth5.style.display='none';
}
function Tenant(){
 setins_rigth1.style.display='none';
 setins_rigth2.style.display='none';
 seting_rigth4.style.display='none';
 seting_rigth5.style.display='none';
 seting_rigth3.style.display='block';
}
function productNamager(){
 setins_rigth1.style.display='none';
 setins_rigth2.style.display='none';
 seting_rigth3.style.display='none';
 seting_rigth5.style.display='none';
 seting_rigth4.style.display='block';
}
function Lease(){
 setins_rigth1.style.display='none';
 setins_rigth2.style.display='none';
 seting_rigth3.style.display='none';
 seting_rigth4.style.display='none';
 seting_rigth5.style.display='block';
}

// ----------------------------

function myorder(){
  const notti1= document.getElementById('notti1');
  notti1.classList.toggle('myorder');
}
function Notification(){
  const Notification= document.getElementById('Notification');
  Notification.classList.toggle('myorder');
}
function User(){
  const User= document.getElementById('User');
  User.classList.toggle('myorder');
}
function notti(){
  const manu= document.getElementById('manu');
  manu.classList.toggle('myorder');

}
// ================================================

 document.addEventListener('DOMContentLoaded', function() {
    const savedProducts = [
        {
            id: 1,
            title: "Wireless Bluetooth Headphones",
            price: 89.99,
            image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
        },
        {
            id: 2,
            title: "Smart Watch with Fitness Tracker",
            price: 129.99,
            image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
        },
        {
            id: 3,
            title: "Portable Bluetooth Speaker",
            price: 45.50,
            image: "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
        }
    ];

    const savedProductsList = document.querySelector('.saved-products-list');
    const itemCountElement = document.querySelector('.item-count');
    const clearAllBtn = document.querySelector('.clear-all-btn');
    const moveAllToCartBtn = document.querySelector('.move-to-cart-btn.footer-btn');
    function renderSavedProducts() {
        if (savedProducts.length === 0) {
            savedProductsList.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-heart-broken"></i>
                    <h3>Your saved items list is empty</h3>
                    <p>Save items you like to see them here</p>
                    <button class="shop-now-btn">Shop Now</button>
                </div>
            `;
            itemCountElement.textContent = "0 items saved";
            return;
        }

        savedProductsList.innerHTML = '';
        savedProducts.forEach(product => {
            const productElement = document.createElement('div');
            productElement.className = 'product-item';
            productElement.innerHTML = `
                <img src="${product.image}" alt="${product.title}" class="product-image">
                <div class="product-details">
                    <h3 class="product-title">${product.title}</h3>
                    <div class="product-price">$${product.price.toFixed(2)}</div>
                    <div class="product-actions">
                        <button class="move-to-cart-btn" data-id="${product.id}">Move to Cart</button>
                        <button class="remove-btn" data-id="${product.id}">Remove</button>
                    </div>
                </div>
            `;
            savedProductsList.appendChild(productElement);
        });

        itemCountElement.textContent = `${savedProducts.length} ${savedProducts.length === 1 ? 'item' : 'items'} saved`;
    }

    renderSavedProducts();
    savedProductsList.addEventListener('click', function(e) {
        const target = e.target;
        
        if (target.classList.contains('remove-btn')) {
            const productId = parseInt(target.getAttribute('data-id'));
            removeProduct(productId);
        }
        
        if (target.classList.contains('move-to-cart-btn')) {
            const productId = parseInt(target.getAttribute('data-id'));
            moveToCart(productId);
        }
    });
    clearAllBtn.addEventListener('click', function() {
        if (savedProducts.length > 0) {
            if (confirm('Are you sure you want to remove all saved items?')) {
                savedProducts.length = 0; 
                renderSavedProducts();
            }
        }
    });
    moveAllToCartBtn.addEventListener('click', function() {
        if (savedProducts.length > 0) {
            if (confirm('Move all saved items to cart?')) {
                alert(`${savedProducts.length} items moved to cart!`);
                savedProducts.length = 0; 
                renderSavedProducts();
            }
        } else {
            alert('No items to move to cart.');
        }
    });
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('shop-now-btn')) {
            alert('Redirecting to shop page...');
        }
    });
    function removeProduct(productId) {
        const index = savedProducts.findIndex(p => p.id === productId);
        if (index !== -1) {
            savedProducts.splice(index, 1);
            renderSavedProducts();
        }
    }

    function moveToCart(productId) {
        const product = savedProducts.find(p => p.id === productId);
        if (product) {
            alert(`"${product.title}" moved to cart!`);
            removeProduct(productId);
        }
    }
});

const Save_Product_Main =document.getElementById('Save_Product_Main');
function opensave(){
    Save_Product_Main.style.display='block';
}
function backsave(){
     Save_Product_Main.style.display='none';''
}


// ---------------------------summaryAmount---------------------


function summaryAmount(){
    const TOTAL_Product = parseFloat(document.getElementById("TOTAL_Product").value) || 0;
    const TOTAL_Amount = parseFloat(document.getElementById("TOTAL_Amount").value) || 0;
    const TOTAL_Discount = parseFloat(document.getElementById("TOTAL_Discount").value) || 0;
    const Payment_amount=TOTAL_Amount - TOTAL_Discount;
    document.getElementById("Total_product").textContent=TOTAL_Product.toFixed(2);
    document.getElementById("Total_amount").textContent= TOTAL_Amount.toFixed(2);
    document.getElementById("discount_amount").textContent=TOTAL_Discount.toFixed(2);
    document.getElementById("Payment_amount").textContent=Payment_amount.toFixed(2);
}

// ---------------------------------------------
 function toggleDropdown() {
    const dropdown = document.getElementById("dropdownList");
    const selected = document.querySelector(".select-selected");
    
    if (dropdown.classList.contains("show")) {
      dropdown.classList.remove("show");
      selected.classList.remove("select-arrow-active");
    } else {
      dropdown.classList.add("show");
      selected.classList.add("select-arrow-active");
      document.getElementById("countrySearch").focus();
    }
  }

  function selectCountry(code, name) {
    document.getElementById("selectedFlag").src = `https://flagcdn.com/${code}.svg`;
    document.getElementById("selectedCountry").textContent = name;
    closeDropdown();
  }

  function filterCountries() {
    const input = document.getElementById("countrySearch");
    const filter = input.value.toUpperCase();
    const items = document.querySelectorAll(".select-items div:not(.search-box)");
    let hasResults = false;

    items.forEach(item => {
      const text = item.textContent || item.innerText;
      if (text.toUpperCase().indexOf(filter) > -1) {
        item.style.display = "flex";
        hasResults = true;
      } else {
        item.style.display = "none";
      }
    });
    const noResults = document.createElement("div");
    noResults.className = "no-results";
    noResults.textContent = "No countries found";
    
    const existingNoResults = document.querySelector(".no-results");
    if (!hasResults && !existingNoResults) {
      document.getElementById("dropdownList").appendChild(noResults);
    } else if (hasResults && existingNoResults) {
      existingNoResults.remove();
    }
  }

  function closeDropdown() {
    document.getElementById("dropdownList").classList.remove("show");
    document.querySelector(".select-selected").classList.remove("select-arrow-active");
  }
  document.addEventListener("click", function(e) {
    if (!e.target.closest(".custom-select")) {
      closeDropdown();
    }
  });
  document.querySelector(".select-selected").addEventListener("keydown", function(e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleDropdown();
    }
  });


//   --------------------location---------------

function locationBack(){
    const Deliver_mian_list=document.getElementById("Deliver_mian_list");
    Deliver_mian_list.style.height="0";
}
function Deliver_mian(){
    const Deliver_mian_list=document.getElementById("Deliver_mian_list");
    Deliver_mian_list.style.height="100vh";
}

const modals = document.querySelectorAll(".modal");
  modals.addEventListener('click', () => {
        modals.style.display='none';  
    });


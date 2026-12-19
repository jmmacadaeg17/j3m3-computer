// J3M3 Computer Store v3.0.0
const CATALOG_VERSION = "2026-12-19-v4.0";
const starter = [
{id:1,name:"Lenovo IdeaPad Slim 3",description:"A laptop option for school tasks, office work, browsing, and everyday use. Ask us for the exact processor, memory, storage, and display details of the available unit.",category:"Laptop",price:32999,image:"img/images.jpg",stock:"In Stock",quantity:10,isNew:true},
{id:2,name:"ASUS VivoBook 15",description:"Need a computer you can bring between home, school, or work? This model is worth considering. Message J3M3 to confirm its full specifications and current availability.",category:"Laptop",price:38999,image:"img/w800.png",stock:"In Stock",quantity:10,isNew:true},
{id:3,name:"HP Pavilion Laptop",description:"A general-purpose notebook for everyday computing. Before ordering, check with the store for the exact configuration, warranty, and included accessories.",category:"Laptop",price:42999,image:"img/Hp_Pavilion_Laptop_15-Eg1029Tu-a_2048x.webp",stock:"In Stock",quantity:10,isNew:false},
{id:4,name:"Acer Aspire 5",description:"This laptop is listed for customers looking for a portable computer for regular tasks. The final performance depends on its actual configuration, so please confirm the specifications with us first.",category:"Laptop",price:35999,image:"img/download.png",stock:"In Stock",quantity:10,isNew:false},
{id:5,name:"Ryzen3 3200G Gaming PC",description:"A desktop package listed for customers who want a ready-to-use computer setup. Please confirm the included parts, monitor, and peripherals with the store before placing an order.",category:"Desktop",price:20000,image:"img/8517ed_39acb8052a0747c8a5662aa4f56fb1ca~mv2.avif",stock:"In Stock",quantity:10,isNew:true},
{id:6,name:"Wireless Keyboard & Mouse",description:"A practical accessory to consider for your workstation. Please check the product photo and ask the store about the exact version available.",category:"Accessories",price:1499,image:"img/168612_1.jpg",stock:"In Stock",quantity:10,isNew:false},
{id:7,name:"Creator Laptop",description:"A general-purpose notebook for everyday computing. Before ordering, check with the store for the exact configuration, warranty, and included accessories.",category:"Laptop",price:52999,image:"img/cbsimp9kdhc8w1tw2t7pytz6exsvvv545729.avif",stock:"Out of Stock",quantity:0,isNew:true},
];
// Assorted starter catalog: sample prices and stock; Admin should confirm actual availability.
starter.push(
{id:8,name:"ASUS PRIME H610M-K D4",description:"Considering this board for an Intel PC? Make sure its socket and memory support match your processor and RAM. Our team can help check the parts list before checkout.",category:"Intel Motherboards",price:4595,image:"img/images (11).jpg",stock:"In Stock",quantity:5,isNew:false},
{id:9,name:"MSI PRO H610M-G DDR4",description:"This motherboard is listed for Intel-based builds. Features can vary by exact revision, so confirm compatibility, ports, and included accessories with the store.",category:"Intel Motherboards",price:4995,image:"img/images (3).jpg",stock:"In Stock",quantity:5,isNew:false},
{id:10,name:"Gigabyte H610M H V2 DDR4",description:"An Intel-platform motherboard option for a custom desktop build. Check the CPU socket, supported processor generation, RAM type, and board size against your other parts before buying.",category:"Intel Motherboards",price:4395,image:"img/images (4).jpg",stock:"In Stock",quantity:5,isNew:false},
{id:11,name:"ASUS PRIME B760M-A D4",description:"Considering this board for an Intel PC? Make sure its socket and memory support match your processor and RAM. Our team can help check the parts list before checkout.",category:"Intel Motherboards",price:8995,image:"img/images (13).jpg",stock:"In Stock",quantity:5,isNew:false},
{id:12,name:"MSI PRO B760M-P DDR4",description:"This motherboard is listed for Intel-based builds. Features can vary by exact revision, so confirm compatibility, ports, and included accessories with the store.",category:"Intel Motherboards",price:7995,image:"img/images (7).jpg",stock:"In Stock",quantity:5,isNew:false},
{id:13,name:"Gigabyte B760M DS3H DDR4",description:"An Intel-platform motherboard option for a custom desktop build. Check the CPU socket, supported processor generation, RAM type, and board size against your other parts before buying.",category:"Intel Motherboards",price:8495,image:"img/images (5).jpg",stock:"In Stock",quantity:5,isNew:false},
{id:14,name:"ASUS TUF GAMING B760-PLUS WIFI D4",description:"Considering this board for an Intel PC? Make sure its socket and memory support match your processor and RAM. Our team can help check the parts list before checkout.",category:"Intel Motherboards",price:11995,image:"img/images (12).jpg",stock:"In Stock",quantity:5,isNew:false},
{id:15,name:"MSI MAG B760 TOMAHAWK WIFI",description:"This motherboard is listed for Intel-based builds. Features can vary by exact revision, so confirm compatibility, ports, and included accessories with the store.",category:"Intel Motherboards",price:14995,image:"img/images (9).jpg",stock:"In Stock",quantity:5,isNew:false},
{id:16,name:"Gigabyte Z790 UD AX",description:"An Intel-platform motherboard option for a custom desktop build. Check the CPU socket, supported processor generation, RAM type, and board size against your other parts before buying.",category:"Intel Motherboards",price:13995,image:"img/images (8).jpg",stock:"In Stock",quantity:5,isNew:false},
{id:17,name:"ASUS PRIME Z790-P WIFI",description:"Considering this board for an Intel PC? Make sure its socket and memory support match your processor and RAM. Our team can help check the parts list before checkout.",category:"Intel Motherboards",price:15995,image:"img/images (6).jpg",stock:"In Stock",quantity:5,isNew:false},
{id:18,name:"MSI PRO Z790-A MAX WIFI",description:"This motherboard is listed for Intel-based builds. Features can vary by exact revision, so confirm compatibility, ports, and included accessories with the store.",category:"Intel Motherboards",price:16995,image:"img/images (14).jpg",stock:"In Stock",quantity:5,isNew:false},
{id:19,name:"ASRock H670M-ITX/ax",description:"An Intel-platform motherboard option for a custom desktop build. Check the CPU socket, supported processor generation, RAM type, and board size against your other parts before buying.",category:"Intel Motherboards",price:9995,image:"img/H670M-ITXax(M1).png",stock:"In Stock",quantity:5,isNew:false},
{id:20,name:"ASUS PRIME A520M-K",description:"Planning a Ryzen build? Compare this board's socket and memory support with your chosen processor and RAM. Ask us if you would like help checking compatibility.",category:"Ryzen Motherboards",price:3995,image:"img/w692.png",stock:"In Stock",quantity:5,isNew:false},
{id:21,name:"MSI A520M-A PRO",description:"This board is listed for AMD-based desktop builds. Please confirm the supported processor series, BIOS requirements, and included accessories before ordering.",category:"Ryzen Motherboards",price:3795,image:"img/w692 (1).png",stock:"In Stock",quantity:5,isNew:false},
{id:22,name:"Gigabyte A520M DS3H V2",description:"An AMD Ryzen-platform motherboard option for a custom PC. Check the CPU socket, supported Ryzen generation, RAM type, and board size before pairing it with other components.",category:"Ryzen Motherboards",price:4295,image:"img/w692 (2).png",stock:"In Stock",quantity:5,isNew:false},
{id:23,name:"ASUS PRIME B550M-A WIFI II",description:"Planning a Ryzen build? Compare this board's socket and memory support with your chosen processor and RAM. Ask us if you would like help checking compatibility.",category:"Ryzen Motherboards",price:6995,image:"img/ryKTnm8FV4TcFW2yhQahEV-1920-80.jpg",stock:"In Stock",quantity:5,isNew:false},
{id:24,name:"MSI B550M PRO-VDH WIFI",description:"This board is listed for AMD-based desktop builds. Please confirm the supported processor series, BIOS requirements, and included accessories before ordering.",category:"Ryzen Motherboards",price:6495,image:"img/61g5avbP9FL._AC_SX569_.jpg",stock:"In Stock",quantity:5,isNew:false},
{id:25,name:"Gigabyte B550M DS3H AC",description:"An AMD Ryzen-platform motherboard option for a custom PC. Check the CPU socket, supported Ryzen generation, RAM type, and board size before pairing it with other components.",category:"Ryzen Motherboards",price:5995,image:"img/61JHSjxTqDL._AC_UF1000,1000_QL80_.jpg",stock:"In Stock",quantity:5,isNew:false},
{id:26,name:"ASUS TUF GAMING B550-PLUS WIFI II",description:"Planning a Ryzen build? Compare this board's socket and memory support with your chosen processor and RAM. Ask us if you would like help checking compatibility.",category:"Ryzen Motherboards",price:8995,image:"",stock:"In Stock",quantity:5,isNew:false},
{id:27,name:"MSI MAG B550 TOMAHAWK MAX WIFI",description:"This board is listed for AMD-based desktop builds. Please confirm the supported processor series, BIOS requirements, and included accessories before ordering.",category:"Ryzen Motherboards",price:9995,image:"img/product_10_20200818095729_5f3b3589ae480.webp",stock:"In Stock",quantity:5,isNew:false},
{id:28,name:"ASUS PRIME B650M-A WIFI II",description:"An AMD Ryzen-platform motherboard option for a custom PC. Check the CPU socket, supported Ryzen generation, RAM type, and board size before pairing it with other components.",category:"Ryzen Motherboards",price:9995,image:"img/product_16492305295c5ae4988ebb6356fcbaa215ee5ec04b.webp",stock:"In Stock",quantity:5,isNew:false},
{id:29,name:"MSI PRO B650M-A WIFI",description:"Planning a Ryzen build? Compare this board's socket and memory support with your chosen processor and RAM. Ask us if you would like help checking compatibility.",category:"Ryzen Motherboards",price:10995,image:"img/product_167273674460b46b34fc149101452b7a963bf9b522.webp",stock:"In Stock",quantity:5,isNew:false},
{id:30,name:"Gigabyte B650 EAGLE AX",description:"This board is listed for AMD-based desktop builds. Please confirm the supported processor series, BIOS requirements, and included accessories before ordering.",category:"Ryzen Motherboards",price:10995,image:"img/images (10).jpg",stock:"In Stock",quantity:5,isNew:false},
{id:31,name:"ASUS TUF GAMING X670E-PLUS WIFI",description:"An AMD Ryzen-platform motherboard option for a custom PC. Check the CPU socket, supported Ryzen generation, RAM type, and board size before pairing it with other components.",category:"Ryzen Motherboards",price:17995,image:"img/images (2).jpg",stock:"In Stock",quantity:5,isNew:false},
{id:32,name:"Intel Core i3-12100F",description:"Looking at an Intel CPU for your next build? Make sure your motherboard supports the exact model. Message us with your parts list if you want a compatibility check.",category:"Intel Processors",price:4995,image:"img/images (18).jpg",stock:"In Stock",quantity:5,isNew:false},
{id:33,name:"Intel Core i3-13100",description:"This processor is listed for Intel-based systems. Confirm the compatible motherboard, memory support, and cooling setup before purchase.",category:"Intel Processors",price:6995,image:"img/images (17).jpg",stock:"In Stock",quantity:5,isNew:false},
{id:34,name:"Intel Core i5-12400F",description:"An Intel processor option for a desktop build or upgrade. Check motherboard socket and BIOS support, along with cooling and power requirements, before choosing this CPU.",category:"Intel Processors",price:7995,image:"img/images (19).jpg",stock:"In Stock",quantity:5,isNew:false},
{id:35,name:"Intel Core i5-13400F",description:"Looking at an Intel CPU for your next build? Make sure your motherboard supports the exact model. Message us with your parts list if you want a compatibility check.",category:"Intel Processors",price:10995,image:"img/images (15).jpg",stock:"In Stock",quantity:5,isNew:false},
{id:36,name:"Intel Core i5-14400F",description:"This processor is listed for Intel-based systems. Confirm the compatible motherboard, memory support, and cooling setup before purchase.",category:"Intel Processors",price:11995,image:"img/images (16).jpg",stock:"In Stock",quantity:5,isNew:false},
{id:37,name:"Intel Core i7-12700F",description:"An Intel processor option for a desktop build or upgrade. Check motherboard socket and BIOS support, along with cooling and power requirements, before choosing this CPU.",category:"Intel Processors",price:14995,image:"img/images (21).jpg",stock:"In Stock",quantity:5,isNew:false},
{id:38,name:"Intel Core i7-13700F",description:"Looking at an Intel CPU for your next build? Make sure your motherboard supports the exact model. Message us with your parts list if you want a compatibility check.",category:"Intel Processors",price:18995,image:"img/intelsdfdxgns.avif",stock:"In Stock",quantity:5,isNew:false},
{id:39,name:"Intel Core i9-14900K",description:"This processor is listed for Intel-based systems. Confirm the compatible motherboard, memory support, and cooling setup before purchase.",category:"Intel Processors",price:32995,image:"img/images (20).jpg",stock:"In Stock",quantity:5,isNew:false},
{id:40,name:"AMD Ryzen 5 5500",description:"An AMD Ryzen processor option for a desktop build or upgrade. Check motherboard socket and BIOS support, plus the cooling solution, before pairing it with your system.",category:"Ryzen Processors",price:4995,image:"img/images (23).jpg",stock:"In Stock",quantity:5,isNew:false},
{id:41,name:"AMD Ryzen 5 5600",description:"Planning to use this Ryzen CPU? Match it with a compatible motherboard and memory kit. You can send J3M3 your parts list for a compatibility check.",category:"Ryzen Processors",price:6495,image:"img/images (22).jpg",stock:"In Stock",quantity:5,isNew:false},
{id:42,name:"AMD Ryzen 5 5600G",description:"This processor is listed for AMD-based systems. Please verify motherboard support, BIOS version, and cooling requirements before ordering.",category:"Ryzen Processors",price:6995,image:"img/amd-ryzen-5-5600g-processor-_tray_-pic1.webp",stock:"In Stock",quantity:5,isNew:false},
{id:43,name:"AMD Ryzen 7 5700X",description:"An AMD Ryzen processor option for a desktop build or upgrade. Check motherboard socket and BIOS support, plus the cooling solution, before pairing it with your system.",category:"Ryzen Processors",price:9995,image:"img/dfhgfghyjfgh_1024x.webp",stock:"In Stock",quantity:5,isNew:false},
{id:44,name:"AMD Ryzen 7 5700G",description:"Planning to use this Ryzen CPU? Match it with a compatible motherboard and memory kit. You can send J3M3 your parts list for a compatibility check.",category:"Ryzen Processors",price:10995,image:"img/sa4g56sa4gsad.avif",stock:"In Stock",quantity:5,isNew:false},
{id:45,name:"AMD Ryzen 5 7600",description:"This processor is listed for AMD-based systems. Please verify motherboard support, BIOS version, and cooling requirements before ordering.",category:"Ryzen Processors",price:11995,image:"img/sdgnsfgns.avif",stock:"In Stock",quantity:5,isNew:false},
{id:46,name:"AMD Ryzen 7 7700",description:"An AMD Ryzen processor option for a desktop build or upgrade. Check motherboard socket and BIOS support, plus the cooling solution, before pairing it with your system.",category:"Ryzen Processors",price:16995,image:"",stock:"In Stock",quantity:5,isNew:false},
{id:47,name:"AMD Ryzen 7 7800X3D",description:"Planning to use this Ryzen CPU? Match it with a compatible motherboard and memory kit. You can send J3M3 your parts list for a compatibility check.",category:"Ryzen Processors",price:21995,image:"img/AMD_RYZEN_7_7800X3D-a_2048x.avif",stock:"In Stock",quantity:5,isNew:false},
{id:48,name:"MSI GeForce GTX 1650 D6",description:"This GPU is listed for desktop systems that need dedicated graphics. Confirm the exact model, dimensions, power connectors, and warranty with the store.",category:"Graphics Cards",price:8995,image:"img/images (27).jpg",stock:"In Stock",quantity:5,isNew:false},
{id:49,name:"ASUS Dual GeForce RTX 3050 6GB",description:"A graphics card option for a PC build or upgrade. Check case clearance, power-supply capacity, and the available display connections before purchasing.",category:"Graphics Cards",price:11995,image:"img/asus_dual_rtx3050-06g.webp",stock:"In Stock",quantity:5,isNew:false},
{id:50,name:"Gigabyte GeForce RTX 3060 12GB",description:"Considering a graphics upgrade? Make sure the card fits your case and that your power supply can support the complete system. Ask us to review your setup.",category:"Graphics Cards",price:16995,image:"img/GigabyteRtx3060GamingOCR2.0GV-N3060GAMING-OC-12GD-2.012gb192bitGDdr6GamingVideocardLHR-a_2048x.avif",stock:"In Stock",quantity:5,isNew:false},
{id:51,name:"MSI GeForce RTX 4060 8GB",description:"This GPU is listed for desktop systems that need dedicated graphics. Confirm the exact model, dimensions, power connectors, and warranty with the store.",category:"Graphics Cards",price:18995,image:"img/images (1).jpg",stock:"In Stock",quantity:5,isNew:false},
{id:52,name:"ASUS Dual GeForce RTX 4060 Ti 8GB",description:"A graphics card option for a PC build or upgrade. Check case clearance, power-supply capacity, and the available display connections before purchasing.",category:"Graphics Cards",price:24995,image:"img/images (25).jpg",stock:"In Stock",quantity:5,isNew:false},
{id:53,name:"Gigabyte Radeon RX 6600 8GB",description:"Considering a graphics upgrade? Make sure the card fits your case and that your power supply can support the complete system. Ask us to review your setup.",category:"Graphics Cards",price:13995,image:"img/images (26).jpg",stock:"In Stock",quantity:5,isNew:false},
{id:54,name:"Kingston Fury Beast 8GB DDR4 3200MHz",description:"This memory kit is listed for system upgrades. Please verify the type, capacity, speed, and compatibility with your current motherboard before ordering.",category:"Memory",price:1295,image:"img/Kingston-Fury-Beast-DDR4-3200mHz-Memory2.jpg",stock:"In Stock",quantity:5,isNew:false},
{id:55,name:"Kingston Fury Beast 16GB DDR4 Kit",description:"A memory option for a compatible desktop build or upgrade. Check whether your motherboard uses DDR4 or DDR5 and confirm the supported speed and capacity.",category:"Memory",price:2495,image:"img/corsair_32gb_ddr4.gif",stock:"In Stock",quantity:5,isNew:false},
{id:56,name:"Corsair Vengeance LPX 32GB DDR4",description:"Thinking of adding RAM? Match the memory generation and supported capacity to your motherboard. Contact us if you are unsure which kit fits your PC.",category:"Memory",price:4595,image:"img/images (28).jpg",stock:"In Stock",quantity:5,isNew:false},
{id:57,name:"Kingston Fury Beast 16GB DDR5",description:"This memory kit is listed for system upgrades. Please verify the type, capacity, speed, and compatibility with your current motherboard before ordering.",category:"Memory",price:3295,image:"img/FURY_Beast_Black_DDR5_1-zm-lg.webp",stock:"In Stock",quantity:5,isNew:false},
{id:58,name:"Corsair Vengeance 32GB DDR5",description:"A memory option for a compatible desktop build or upgrade. Check whether your motherboard uses DDR4 or DDR5 and confirm the supported speed and capacity.",category:"Memory",price:5995,image:"img/bfdbdf_0b25f109-e2b0-4818-b9bd-4b02409dcf0e.avif",stock:"In Stock",quantity:5,isNew:false},
{id:59,name:"Kingston NV2 500GB NVMe SSD",description:"Need more room for files, apps, or games? Confirm that your device supports this drive's interface and physical size before ordering.",category:"Storage",price:2195,image:"img/0740617329919_1024x.avif",stock:"In Stock",quantity:5,isNew:false},
{id:60,name:"Kingston NV2 1TB NVMe SSD",description:"This drive is listed as a storage upgrade. Ask the store to confirm compatibility, warranty coverage, and the exact model in stock.",category:"Storage",price:3695,image:"img/0740617329858.avif",stock:"In Stock",quantity:5,isNew:false},
{id:61,name:"Samsung 990 EVO 1TB NVMe SSD",description:"A storage option for adding space or upgrading a computer. Check the drive type and available M.2 or SATA connection on your motherboard before purchase.",category:"Storage",price:5995,image:"img/images (30).jpg",stock:"In Stock",quantity:5,isNew:false},
{id:62,name:"Crucial BX500 1TB SATA SSD",description:"Need more room for files, apps, or games? Confirm that your device supports this drive's interface and physical size before ordering.",category:"Storage",price:3995,image:"img/images (29).jpg",stock:"In Stock",quantity:5,isNew:false},
{id:63,name:"Seagate Barracuda 2TB HDD",description:"This drive is listed as a storage upgrade. Ask the store to confirm compatibility, warranty coverage, and the exact model in stock.",category:"Storage",price:3495,image:"img/bfbfddfb.avif",stock:"In Stock",quantity:5,isNew:false},
{id:64,name:"Corsair CV550 550W 80+ Bronze",description:"A power supply option for a desktop build. Choose one that meets the system's total power needs and has the right connectors for your components.",category:"Power Supplies",price:2995,image:"img/A750GL_3.avif",stock:"In Stock",quantity:5,isNew:false},
{id:65,name:"Cooler Master MWE 650 Bronze V2",description:"Before choosing a PSU, check your processor and graphics card requirements, case size, and connector needs. We can help review your parts list.",category:"Power Supplies",price:3995,image:"img/images (31).jpg",stock:"In Stock",quantity:5,isNew:false},
{id:66,name:"MSI MAG A750GL 750W Gold",description:"This power supply is listed for PC builds and upgrades. Confirm its exact rating, connectors, warranty, and suitability for your components.",category:"Power Supplies",price:5995,image:"img/images (32).jpg",stock:"In Stock",quantity:5,isNew:false},
{id:67,name:"Tecware Nexus Air M2",description:"A case option for putting together or refreshing a desktop PC. Check motherboard size, graphics-card length, cooler clearance, and fan support before buying.",category:"Cases",price:1995,image:"img/images (35).jpg",stock:"In Stock",quantity:5,isNew:false},
{id:68,name:"Montech X3 Mesh",description:"Choosing a case? Make sure your motherboard and other components fit, with enough room for cooling and cable management. Ask us about the exact dimensions.",category:"Cases",price:2995,image:"img/1100.webp",stock:"In Stock",quantity:5,isNew:false},
{id:69,name:"NZXT H5 Flow",description:"This PC case is listed for desktop builds. Confirm the supported board sizes, included fans, and component clearance with the store.",category:"Cases",price:5495,image:"img/51wAv5q4adL.jpg",stock:"In Stock",quantity:5,isNew:false},
{id:70,name:"AOC 24B2XH 24-inch Monitor",description:"A monitor option for a computer desk, study area, or gaming setup. Check the resolution, refresh rate, available ports, and included cables for the exact unit.",category:"Monitors",price:4995,image:"img/Nvision_EG24S1_PRO_180HZ_Flat_IPS_Panel_24_Gaming_Monitor_Black-a_2048x.avif",stock:"In Stock",quantity:5,isNew:false},
{id:71,name:"Nvision EG24S1 24-inch 100Hz",description:"Looking for a display to complete your setup? Compare its size, resolution, refresh rate, and connection ports with your computer's output.",category:"Monitors",price:4495,image:"img/images (33).jpg",stock:"In Stock",quantity:5,isNew:false},
{id:72,name:"MSI G244F E2 180Hz Monitor",description:"This monitor is listed for everyday computing and entertainment. Please confirm the panel details, ports, warranty, and included accessories before ordering.",category:"Monitors",price:7995,image:"img/product_16950225027023f9e0e5f86cdb7e4d8de73e468b1b.webp",stock:"In Stock",quantity:5,isNew:false},
{id:73,name:"Logitech G102 Gaming Mouse",description:"A useful add-on for a home, school, or office setup. If you need to check compatibility or what comes in the box, send us a message before ordering.",category:"Accessories",price:1095,image:"img/g203-gallery-5.webp",stock:"In Stock",quantity:5,isNew:false},
{id:74,name:"Redragon K552 Mechanical Keyboard",description:"Made to complement a computer setup, whether at home or at work. Contact J3M3 to confirm the exact model, connection, and included accessories.",category:"Accessories",price:1895,image:"img/images (34).jpg",stock:"In Stock",quantity:5,isNew:false},
{id:75,name:"HyperX Cloud Stinger 2 Headset",description:"A practical accessory to consider for your workstation. Please check the product photo and ask the store about the exact version available.",category:"Accessories",price:2495,image:"",stock:"In Stock",quantity:5,isNew:false},
{id:76,name:"Fantech Leviosa Microphone",description:"A useful add-on for a home, school, or office setup. If you need to check compatibility or what comes in the box, send us a message before ordering.",category:"Accessories",price:1595,image:"img/Product_Image_MCX04_4.webp",stock:"In Stock",quantity:5,isNew:false},
{id:77,name:"Logitech C270 HD Webcam",description:"Made to complement a computer setup, whether at home or at work. Contact J3M3 to confirm the exact model, connection, and included accessories.",category:"Accessories",price:1195,image:"img/0097855070753.avif",stock:"In Stock",quantity:5,isNew:false}
,{id:78,name:"CPU Cooler – Intel Compatible",description:"CPU cooling option for supported Intel desktop sockets. Confirm exact socket mounting support and case clearance before purchase.",category:"CPU Coolers",price:1895,image:"",stock:"In Stock",quantity:5,isNew:true,platform:"Intel",coolerCompatibility:"Intel"}
,{id:79,name:"CPU Cooler – AMD Ryzen Compatible",description:"CPU cooling option for supported AMD Ryzen desktop sockets. Confirm AM4 or AM5 mounting support and case clearance before purchase.",category:"CPU Coolers",price:1895,image:"",stock:"In Stock",quantity:5,isNew:true,platform:"AMD",coolerCompatibility:"AMD Ryzen"}
);

// The source-code catalog is checked on every page load. If you edit any
// product below, the saved browser catalog is refreshed automatically.
// Admin changes remain saved while the source-code catalog stays unchanged.
let products;
try {
  const sourceSnapshot = JSON.stringify(starter);
  const previousSnapshot = localStorage.getItem("j3m3_source_catalog_snapshot");
  const savedProducts = localStorage.getItem("j3m3_products");
  if (previousSnapshot !== sourceSnapshot || !savedProducts) {
    products = starter.map(product => ({ ...product }));
    localStorage.setItem("j3m3_products", JSON.stringify(products));
    localStorage.setItem("j3m3_source_catalog_snapshot", sourceSnapshot);
  } else {
    products = JSON.parse(savedProducts);
    if (!Array.isArray(products)) throw new Error("Invalid saved catalog");
  }
} catch (error) {
  products = starter.map(product => ({ ...product }));
}
products = products.map(p => ({...p, quantity: Number.isFinite(Number(p.quantity)) ? Math.max(0, Number(p.quantity)) : (p.stock === "Out of Stock" ? 0 : 10)}));
products.forEach(p => p.stock = p.quantity > 0 ? "In Stock" : "Out of Stock");
let cart=readStore("j3m3_cart",[]),category="All";
const STORE_DEFAULTS={address:"Baguio City, Philippines (please set the exact shop address in Admin)",hours:"Please confirm store hours with the Admin."};
function storeInfo(){return {...STORE_DEFAULTS,...readStore("j3m3_store_info",{})};}
const DEFAULT_PAYMENTS=[{id:'gcash',name:'GCash',details:'Pay securely using GCash via PayMongo Checkout.',enabled:true},{id:'maya',name:'Maya',details:'Pay securely using Maya via PayMongo Checkout.',enabled:true}];
function paymentOptions(){let list=readStore('j3m3_payment_settings',DEFAULT_PAYMENTS);if(!Array.isArray(list))list=DEFAULT_PAYMENTS;return list.filter(x=>['gcash','maya'].includes(String(x.id||'').toLowerCase())||['gcash','maya'].includes(String(x.name||'').toLowerCase()));}
const activeRole=()=>sessionStorage.getItem("j3m3_demo_role");
function guestIdentity(){let id=localStorage.getItem('j3m3_guest_reference');if(!id){const token=window.crypto?.randomUUID?crypto.randomUUID().replace(/-/g,'').slice(0,12).toUpperCase():Math.random().toString(36).slice(2,14).toUpperCase();id='GUEST-'+token;localStorage.setItem('j3m3_guest_reference',id);}return id;}
const activeEmail=()=>sessionStorage.getItem("j3m3_demo_email")||guestIdentity();
function readStore(key,fallback){try{return JSON.parse(localStorage.getItem(key)||JSON.stringify(fallback))}catch{return fallback}}
function writeStore(key,value){localStorage.setItem(key,JSON.stringify(value))}
function refreshOrderDeadlines(){let orders=readStore("j3m3_orders",[]),now=Date.now(),changed=false;orders.forEach(o=>{if((o.status==="Awaiting balance"||o.status==="Awaiting downpayment"||o.status==="Awaiting full payment")&&o.deadline&&now>new Date(o.deadline).getTime()){o.status="Voided";o.voidedAt=new Date().toISOString();changed=true;}});if(changed)writeStore("j3m3_orders",orders);}
const money=n=>Number(n).toLocaleString("en-PH"),safe=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let currentPage=1, pageSize=50, previewProduct=null;
function updateResponsivePageSize(){const next=window.matchMedia('(max-width: 600px)').matches?16:window.matchMedia('(max-width: 900px)').matches?25:50;if(next!==pageSize){pageSize=next;currentPage=1;renderProducts();}}
function updateResponsivePageSizeIfNeeded(){const next=window.matchMedia('(max-width: 600px)').matches?16:window.matchMedia('(max-width: 900px)').matches?25:50;if(next!==pageSize){pageSize=next;currentPage=1;}}
window.addEventListener('resize',()=>{clearTimeout(window.__j3m3ResizeTimer);window.__j3m3ResizeTimer=setTimeout(updateResponsivePageSize,120);});
function renderCategoryFilters(){const wrap=document.querySelector('.filters');if(!wrap)return;let toggle=wrap.querySelector('.category-menu-toggle');if(!toggle){toggle=document.createElement('button');toggle.type='button';toggle.className='category-menu-toggle';toggle.textContent='☰ Categories';toggle.onclick=()=>wrap.classList.toggle('categories-open');wrap.insertBefore(toggle,wrap.firstChild);}const search=document.getElementById('search');const categories=['All',...new Set(products.map(p=>String(p.category||'Other').trim()).filter(Boolean))];wrap.querySelectorAll('button[data-dynamic-category]').forEach(b=>b.remove());categories.forEach(cat=>{if(cat==='All'||['Laptop','Desktop','Accessories','Components'].includes(cat))return;const b=document.createElement('button');b.dataset.dynamicCategory='true';b.textContent=cat;b.classList.toggle('active',category===cat);b.onclick=()=>filterCategory(cat,b);wrap.insertBefore(b,search);});}
function motherboardSocketLabel(p){
 const text=[p.name,p.description,p.category].filter(Boolean).join(' ').toUpperCase();
 if(!/MOTHERBOARD/.test(text))return '';
 if(/AM5|B650|B850|X670|X870|A620|A720/.test(text))return 'AM5';
 if(/AM4|B350|B450|B550|X370|X470|X570|A320|A520/.test(text))return 'AM4';
 return 'Socket not specified';
}
function isDesktopProduct(p){return /desktop|system unit|gaming pc|computer set/i.test(String(p.category||'')+' '+String(p.name||''));}
function card(p){let out=Number(p.quantity)<=0,socket=motherboardSocketLabel(p);return `<article class="card" onclick="previewProductById(${Number(p.id)})" tabindex="0"><div class="photo">${p.image?`<img src="${safe(p.image)}" alt="${safe(p.name)}" loading="lazy">`:""}${p.isNew?'<span class="badge">New arrival</span>':""}</div><div class="cardbody"><div class="meta"><span>${safe(p.category)}${socket?` · ${socket}`:""}</span><span class="stock-status ${out?"out":"in"}">${out?"● Out of stock":"● In stock"}</span></div><h3>${safe(p.name)}</h3>${p.description?`<p class="product-description">${safe(p.description)}</p>`:""}<div class="cardbottom"><b class="price">₱${money(p.price)}</b><button class="add" ${out?"disabled":""} onclick="event.stopPropagation();addToCart(${Number(p.id)})">${out?"Unavailable":"Add to cart +"}</button></div></div></article>`}
function renderNewArrivals(){let el=document.getElementById("new-arrivals");if(!el)return;let a=products.filter(p=>p.isNew);el.innerHTML=a.length?`<button class="carousel-arrow" onclick="moveArrivals(-1)" aria-label="Previous arrivals">‹</button><div class="arrival-track">${a.map(card).join("")}</div><button class="carousel-arrow" onclick="moveArrivals(1)" aria-label="Next arrivals">›</button>`:'<p class="empty">No new arrivals yet.</p>';}
function moveArrivals(direction){const track=document.querySelector('.arrival-track');if(track)track.scrollBy({left:direction*260,behavior:'smooth'});}
function renderProducts(){
 let el=document.getElementById("product-list");if(!el)return;
 updateResponsivePageSizeIfNeeded();renderCategoryFilters();
 let q=(document.getElementById("search")?.value||"").toLowerCase();
 let a=products.filter(p=>(category==="All"||p.category===category)&&p.name.toLowerCase().includes(q));
 let pages=Math.max(1,Math.ceil(a.length/pageSize));currentPage=Math.min(currentPage,pages);
 let shown=a.slice((currentPage-1)*pageSize,currentPage*pageSize);
 el.innerHTML=shown.length?shown.map(card).join(""):'<p class="empty">No matching products.</p>';
 let pager=document.getElementById('product-pagination');if(!pager)return;
 if(pages<=1){pager.innerHTML='';return;}
 let first=Math.max(1,Math.min(currentPage-2,pages-4)),last=Math.min(pages,first+4);
 let nums=Array.from({length:last-first+1},(_,i)=>first+i).map(n=>`<button class="page-number ${n===currentPage?'active':''}" aria-label="Go to page ${n}" ${n===currentPage?'aria-current="page"':''} onclick="changeProductPage(${n})">${n}</button>`).join('');
 pager.innerHTML=`<button ${currentPage===1?'disabled':''} onclick="changeProductPage(${currentPage-1})">Previous</button><div class="page-numbers">${nums}</div><span class="page-count">Page ${currentPage} of ${pages}</span><button ${currentPage===pages?'disabled':''} onclick="changeProductPage(${currentPage+1})">Next</button>`;
}
function changeProductPage(page){currentPage=page;renderProducts();document.getElementById('product-list')?.scrollIntoView({behavior:'smooth',block:'start'});}
function previewProductById(id){let p=products.find(x=>Number(x.id)===Number(id));if(!p)return;let box=document.getElementById('product-preview');if(!box)return;box.innerHTML=`<div class="preview-card"><button class="preview-close" onclick="closeProductPreview()">×</button>${p.image?`<img src="${safe(p.image)}" alt="${safe(p.name)}">`:""}<div><small>Product ID: ${Number(p.id)} · ${safe(p.category)}</small><h2>${safe(p.name)}</h2>${motherboardSocketLabel(p)?`<p class="socket-badge">${motherboardSocketLabel(p)} motherboard platform</p>`:""}<b>₱${money(p.price)}</b><p>${safe(p.description||'Product details and availability can be confirmed with J3M3 Computer Store.')}</p><p class="stock-status ${Number(p.quantity)<=0?'out':'in'}">● ${safe(p.stock)}</p><button class="cta" onclick="addToCart(${Number(p.id)});closeProductPreview()" ${Number(p.quantity)<=0?'disabled':''}>Add to cart</button></div></div>`;box.classList.add('show');}
function closeProductPreview(){document.getElementById('product-preview')?.classList.remove('show')}
function filterCategory(c,b){category=c;document.querySelector('.filters')?.classList.remove('categories-open');currentPage=1;document.querySelectorAll(".filters button").forEach(x=>x.classList.remove("active"));b.classList.add("active");renderProducts()}
function addToCart(id){
 if(activeRole()!=="customer"){alert("Please sign in using a Customer account before adding items to your cart.");location.href="login.html?role=customer";return;}
 let p=products.find(x=>Number(x.id)===Number(id));if(!p||Number(p.quantity)<=0)return;
 const existing=cart.find(x=>Number(x.id)===Number(p.id));if(existing)existing.qty=(existing.qty||1)+1;else cart.push({...p,qty:1,...(isDesktopProduct(p)?{orderType:'System Unit'}:{})});let activity=readStore("j3m3_cart_activity",[]);activity.unshift({name:activeEmail(),product:p.name,price:p.price,time:new Date().toLocaleString(),status:"Added to cart"});writeStore("j3m3_cart_activity",activity.slice(0,200));updateCart();openCart();
}
function updateCart(){writeStore('j3m3_cart',cart);let count=document.getElementById('cart-count'),items=document.getElementById('cart-items'),total=document.getElementById('cart-total');if(count)count.textContent=cart.reduce((n,p)=>n+(p.qty||1),0);if(items)items.innerHTML=cart.map((p,i)=>`<div class="cartrow">${p.image?`<img class="cartrow-image" src="${safe(p.image)}" alt="${safe(p.name)}">`:""}<div class="cartrow-info"><b>${safe(p.name)}</b><small>${safe(p.category||'Product')}</small>${p.customBuildOrderType?`<small>Custom Build · ${safe(p.customBuildOrderType)}</small>`:''}${isDesktopProduct(p)?`<label class="cart-order-type">Order type <select aria-label="Order type for ${safe(p.name)}" onchange="setCartOrderType(${i},this.value)"><option value="System Unit" ${(p.orderType||'System Unit')==='System Unit'?'selected':''}>System Unit Only</option><option value="Complete Set" ${p.orderType==='Complete Set'?'selected':''}>Complete Set</option></select></label>`:''}<span>₱${money(p.price)} each</span><div class="cart-qty-controls"><button type="button" onclick="changeCartQty(${i},-1)" aria-label="Decrease quantity">−</button><b>${p.qty||1}</b><button type="button" onclick="changeCartQty(${i},1)" aria-label="Increase quantity">+</button><button type="button" class="cart-delete" onclick="removeItem(${i})" aria-label="Remove ${safe(p.name)} from cart">Delete</button></div></div><b class="cartrow-line-total">₱${money(p.price*(p.qty||1))}</b></div>`).join('')||'<p class="cart-empty">Your cart is empty. Add a product to get started.</p>';if(total)total.textContent=money(cartTotal());let pay=document.getElementById('payment-summary');if(pay)updatePaymentSummary();}
function setCartOrderType(index,value){if(!['System Unit','Complete Set'].includes(value)||!cart[index]||!isDesktopProduct(cart[index]))return;cart[index].orderType=value;updateCart();}
function cartTotal(){return cart.reduce((s,p)=>s+Number(p.price)*(p.qty||1),0)}
function changeCartQty(i,delta){const item=cart[i];if(!item)return;const next=(item.qty||1)+delta;if(next<1){removeItem(i);return;}const product=products.find(p=>Number(p.id)===Number(item.id));if(delta>0&&product&&next>Number(product.quantity)){alert('Only '+product.quantity+' unit(s) currently in stock.');return;}item.qty=next;updateCart();}
function updatePaymentSummary(){let total=cartTotal(),mode=document.getElementById("payment-plan")?.value||"full",amount=mode==="down"?Math.max(1000,Math.ceil(total*.3)):total;let out=document.getElementById("payment-summary");if(out)out.textContent=mode==="down"?`Downpayment due now: ₱${money(Math.min(amount,total))} (minimum ₱1,000). Remaining balance: ₱${money(Math.max(0,total-Math.min(amount,total)))} due within 7 days.`:`Full payment due: ₱${money(total)}.`;}
function openCart(){document.getElementById("cart")?.classList.add("open");document.getElementById("shade")?.classList.add("show")}
function continueShopping(){document.getElementById('cart')?.classList.remove('open');document.getElementById('shade')?.classList.remove('show');document.getElementById('product-list')?.scrollIntoView({behavior:'smooth',block:'start'});}
function toggleCart(){if(activeRole()!=="customer"){alert("Please sign in using a Customer account to open your cart.");location.href="login.html?role=customer";return;}let el=document.getElementById("cart");if(!el)return;let opening=!el.classList.contains("open");el.classList.toggle("open");document.getElementById("shade")?.classList.toggle("show",opening)}
function openOrderTracking(){if(activeRole()!=="customer"){alert("Please sign in as a Customer to view order tracking.");location.href="login.html?role=customer";return;}const dialog=document.getElementById('order-tracking-dialog');if(dialog&&!dialog.open)dialog.showModal();renderCustomerOrders();}
function closeOrderTracking(){document.getElementById('order-tracking-dialog')?.close();}
function updateDeliveryChoices(){let area=document.getElementById('delivery-area')?.value||'baguio',carrier=document.getElementById('delivery-carrier'),help=document.getElementById('delivery-help');if(!carrier)return;let choices=area==='local'?['Errand','Grab']:['Bus Terminal','LBC'];carrier.innerHTML=choices.map(x=>`<option>${x}</option>`).join('');if(help)help.textContent=area==='local'?'Baguio City and La Trinidad: Errand or Grab.':'Outside Baguio City and La Trinidad: Bus Terminal or LBC only.';}

async function openAdminAccount(){const dlg=document.getElementById('admin-account-dialog'),box=document.getElementById('admin-account-content');if(!dlg||!box)return;dlg.showModal();box.textContent='Loading account information…';if(!window.j3m3Supabase){box.textContent='Account details require Supabase sign-in.';return;}const {data:{user}}=await window.j3m3Supabase.auth.getUser();if(!user){box.textContent='No signed-in account found.';return;}const {data}=await window.j3m3Supabase.from('profiles').select('full_name,facebook_name,contact_number,address,role,avatar_url').eq('id',user.id).maybeSingle();const nickname=sessionStorage.getItem('j3m3_admin_nickname')||user.user_metadata?.admin_nickname||'J3M3 Admin';box.innerHTML=`<div class="profile-first">${data?.avatar_url?`<img src="${safe(data.avatar_url)}" alt="Profile picture">`:'<div class="profile-placeholder">♙</div>'}<div><b>${safe(data?.full_name||'J3M3 Admin')}</b><br><small>Profile photo</small></div></div><p><b>Email</b><br>${safe(user.email||'')}</p><p><b>Role</b><br>${safe(data?.role||activeRole()||'admin')}</p><p><b>Admin nickname</b><br>${safe(nickname)}</p><p><b>Full name</b><br>${safe(data?.full_name||'')}</p><p><b>Facebook name</b><br>${safe(data?.facebook_name||'')}</p><p><b>Contact</b><br>${safe(data?.contact_number||'')}</p><p><b>Address</b><br>${safe(data?.address||'')}</p>`;}
function initPickupDateLimits(){const date=document.getElementById('pickup-date');if(!date)return;const localDate=d=>{const x=new Date(d.getTime()-d.getTimezoneOffset()*60000);return x.toISOString().slice(0,10)};const today=new Date();const max=new Date();max.setDate(max.getDate()+7);date.min=localDate(today);date.max=localDate(max);const wrap=document.getElementById('pickup-schedule-fields');if(wrap)wrap.hidden=(document.getElementById('delivery-method')?.value||'Pickup')!=='Pickup';}
let adminMessageChannel=null;
async function loadRealtimeAdminMessage(msg){
 if(!window.j3m3Supabase||!msg?.conversation_id)return;
 const {data:conv,error}=await window.j3m3Supabase.from('conversations').select('id,customer_id,guest_reference,guest_name').eq('id',msg.conversation_id).maybeSingle();
 if(error||!conv)return;
 let customer=conv.guest_reference||conv.customer_id||'Customer';
 if(conv.customer_id){
   const {data:accounts}=await window.j3m3Supabase.rpc('j3m3_admin_list_accounts');
   const account=(accounts||[]).find(a=>a.id===conv.customer_id);customer=account?.email||customer;
 }
 let rows=chatHistory();
 if(!rows.some(r=>r.dbMessageId===msg.id)){
   rows.push({customer,reference:customer,visitorType:msg.sender_role==='guest'?'guest':'customer',from:'customer',text:msg.body||'',time:new Date(msg.created_at||Date.now()).toLocaleString(),dbMessageId:msg.id});
   writeStore('j3m3_chat_messages',rows.slice(-500));
 }
}
function startAdminMessageNotifications(){
 if(!window.j3m3Supabase||!['admin','owner','developer'].includes(activeRole())||adminMessageChannel)return;
 const badge=document.getElementById('admin-message-notification');
 const channel=window.j3m3Supabase.channel('j3m3-admin-inbox-v310')
 .on('postgres_changes',{event:'INSERT',schema:'public',table:'messages'},payload=>{
   const msg=payload.new||{};if(!['customer','guest'].includes(msg.sender_role))return;
   if(badge){badge.hidden=false;badge.textContent=String((Number(badge.textContent)||0)+1);}
   const toast=document.getElementById('admin-message-toast');
   if(toast){toast.textContent='New customer message received.';toast.hidden=false;setTimeout(()=>{toast.hidden=true;},6500);}
   if(document.getElementById('admin-chat-rows'))loadRealtimeAdminMessage(msg).then(()=>renderAdminChats()).catch(err=>console.warn('Admin inbox refresh:',err.message));
   if(typeof refreshAdminInsights==='function')refreshAdminInsights();
   if('Notification' in window&&Notification.permission==='granted')new Notification('J3M3: New customer message',{body:'A customer sent a message to the store page.'});
 }).subscribe();
 adminMessageChannel=channel;
}
function clearAdminMessageNotification(){const badge=document.getElementById('admin-message-notification');if(badge){badge.hidden=true;badge.textContent='0';}}

function initAdminNickname(){if(activeRole()!=='admin')return;let nickname=sessionStorage.getItem('j3m3_admin_nickname');if(!nickname){nickname=prompt('Enter the Admin nickname customers will see in your chat replies:','Admin JM')||'J3M3 Admin';sessionStorage.setItem('j3m3_admin_nickname',nickname.trim().slice(0,40)||'J3M3 Admin');}}

function renderPaymentChoices(){let select=document.getElementById('payment-method');if(!select)return;let enabled=paymentOptions().filter(x=>x.enabled);select.innerHTML=enabled.map(x=>`<option value="${safe(x.name)}">${safe(x.name)}</option>`).join('');if(!enabled.length)select.innerHTML='<option value="">Contact store for payment</option>';renderSelectedPaymentDetails();}
function renderSelectedPaymentDetails(){let selected=document.getElementById('payment-method')?.value,method=paymentOptions().find(x=>x.name===selected),el=document.getElementById('payment-method-details');if(el){let link=method?.link||'';el.innerHTML=safe(method?.details||'Please contact the store for payment instructions.')+(link&&/^https:\/\//i.test(link)?`<br><a href="${safe(link)}" target="_blank" rel="noopener">Open payment link / QR ↗</a>`:'');}}
function removeItem(i){cart.splice(i,1);updateCart();}
async function checkout(){
 if(activeRole()!=="customer"){alert("Sign in as a Customer to continue.");location.href="login.html?role=customer";return;}
 if(!cart.length){alert("Your cart is empty.");return;}
 let total=cartTotal(),plan=document.getElementById("payment-plan")?.value||"full",method=document.getElementById("payment-method")?.value||"GCash";
 let pickupDate=document.getElementById('pickup-date')?.value||'',pickupTime=document.getElementById('pickup-time')?.value||'';
 let down=plan==="down"?Math.min(total,Math.max(1000,Math.ceil(total*.3))):total;
 if(plan==="down"&&total<1000){alert("For orders below ₱1,000, full payment is required.");return;}
 let orders=readStore("j3m3_orders",[]),now=new Date(),deadline=new Date(now.getTime()+7*24*60*60*1000);
 let delivery=document.getElementById("delivery-method")?.value||"Pickup",deliveryArea=delivery==="Delivery"?(document.getElementById("delivery-area")?.value||"local"):"",carrier=delivery==="Delivery"?(document.getElementById("delivery-carrier")?.value||(deliveryArea==="local"?"Errand":"LBC")):"Store pickup",pickupLocation=storeInfo().address;
 if(delivery==='Pickup'){const d=new Date(pickupDate+'T'+(pickupTime||'00:00'));const today=new Date();today.setHours(0,0,0,0);const max=new Date();max.setHours(23,59,59,999);max.setDate(max.getDate()+7);if(!pickupDate||!pickupTime||Number.isNaN(d.getTime())||d<new Date()||d>max){alert('Choose a pickup date and time within the next 7 days.');return;}}
 let order={id:"J3M3-"+Date.now(),customer:activeEmail(),items:cart.map(p=>({id:Number(p.id),name:p.name,price:Number(p.price),quantity:p.qty||1})),total,plan,method,pickupSchedule:delivery==='Pickup'?{date:pickupDate,time:pickupTime}:null,paymentDetails:paymentOptions().find(x=>x.name===method)?.details||"",delivery,deliveryArea,carrier,pickupLocation,paidAmount:0,amountDueNow:down,balance:total-down,status:plan==="down"?"Awaiting downpayment":"Awaiting full payment",createdAt:now.toISOString(),deadline:plan==="down"?deadline.toISOString():null};
 orders.unshift(order);writeStore("j3m3_orders",orders);if(window.j3m3Supabase){const {data:{user}}=await window.j3m3Supabase.auth.getUser();if(user){const {error}=await window.j3m3Supabase.from("orders").insert({customer_id:user.id,order_code:order.id,status:order.status,payment_method:method,fulfillment:delivery==="Delivery"?carrier:"Pickup",total,details:order});if(error){console.error("Supabase order save:",error);alert("Order was saved locally but could not sync to Supabase: "+error.message);}}}if(['GCash','Maya'].includes(method)){try{const {data:{session}}=await window.j3m3Supabase.auth.getSession();if(!session?.access_token)throw new Error('Please sign in again before paying.');const response=await fetch('/.netlify/functions/paymongo-checkout',{method:'POST',headers:{'content-type':'application/json','authorization':'Bearer '+session.access_token},body:JSON.stringify({orderId:order.id,amount:down,plan,total,method,items:order.items})});const result=await response.json();if(!response.ok||!result.checkout_url)throw new Error(result.error||'Payment checkout could not be created.');order.checkoutUrl=result.checkout_url;order.checkoutSessionId=result.checkout_session_id;writeStore('j3m3_orders',orders);window.location.href=result.checkout_url;return;}catch(err){alert('Order request saved, but online payment could not start: '+err.message+' Please ask the store to check PayMongo setup. Your cart is still available; do not submit repeatedly until the payment setup is checked.');return;}}devLog("INFO","Order inquiry created: "+order.id+" / "+order.customer);alert(`Order request ${order.id} saved. ${delivery}: ${carrier}. Payment method: ${method}. Amount due now: ₱${money(down)}. ${plan==="down"?"Pay the remaining balance within 7 days or the reservation will be voided.":"Please complete full payment to confirm."}`);
 cart=[];updateCart();toggleCart();if(document.getElementById("admin-orders"))renderAdminOrders();
}
function toggleMobileNav(force){
  const header = document.querySelector(".store-header");
  const button = document.querySelector(".menu-toggle");
  if (!header || !button) return;
  const isOpen = typeof force === "boolean" ? force : !header.classList.contains("menu-open");
  header.classList.toggle("menu-open", isOpen);
  button.setAttribute("aria-expanded", String(isOpen));
  button.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
}
document.querySelectorAll(".store-nav a").forEach(link => link.addEventListener("click", () => toggleMobileNav(false)));
document.addEventListener("keydown", event => { if (event.key === "Escape") toggleMobileNav(false); });
let catalogSyncQueue=Promise.resolve();
function save(){localStorage.setItem("j3m3_products",JSON.stringify(products));if(!window.j3m3Supabase)return Promise.resolve();catalogSyncQueue=catalogSyncQueue.then(async()=>{const {data:{user}}=await window.j3m3Supabase.auth.getUser();if(!user)return;const rows=products.map(p=>({id:Number(p.id),name:p.name,category:p.category,price:Number(p.price),quantity:Number(p.quantity||0),image_url:p.image||null,description:p.description||'',is_new:!!p.isNew,platform:p.platform||null,memory_type:p.memoryType||null,cooler_compatibility:p.coolerCompatibility||null}));if(!rows.length)return;const {error}=await window.j3m3Supabase.from('products').upsert(rows);if(error)throw error;}).catch(error=>{console.warn('Supabase product sync:',error.message);});return catalogSyncQueue;}
async function loadSupabaseProducts(){
 if(!window.j3m3Supabase)return;
 const {data,error}=await window.j3m3Supabase.from('products').select('*').order('id');
 if(error){console.warn('Supabase catalog read:',error.message);return;}
 // Keep the complete 77-item source catalog visible even when Supabase only
 // contains a partial set of rows. Database values override matching IDs.
 // Keep bundled product photos; a saved database image takes priority.
 const restoredDeletedIds=readStore('j3m3_deleted_product_ids_v212',[]).map(Number).filter(id=>id!==7);writeStore('j3m3_deleted_product_ids_v212',restoredDeletedIds);const deletedIds=new Set(restoredDeletedIds);
 const merged=new Map(starter.filter(p=>!deletedIds.has(Number(p.id))).map(p=>[Number(p.id),{...p}]));
 (data||[]).forEach(row=>{
  const id=Number(row.id);
  if(deletedIds.has(id))return;
  const existing=merged.get(id);
  const dbImage=row.image_url||'';
  merged.set(id,{
   ...(existing||{}),id,name:row.name||existing?.name||'Unnamed product',
   category:row.category||existing?.category||'Other',
   price:Number(row.price??existing?.price??0),
   quantity:Number(row.quantity??existing?.quantity??0),
   // Preserve the verified bundled photo when no database photo is saved.
   image:(dbImage&&!/^img\/product-\d+\.png$/i.test(dbImage))?dbImage:(existing?.image||''),
   description:row.description||existing?.description||'',
   platform:row.platform||existing?.platform||'',memoryType:row.memory_type||existing?.memoryType||'',coolerCompatibility:row.cooler_compatibility||existing?.coolerCompatibility||'',
   isNew:row.is_new===undefined?(existing?.isNew||false):!!row.is_new,
   stock:Number(row.quantity??existing?.quantity??0)>0?'In Stock':'Out of Stock'
  });
 });
 products=[...merged.values()].sort((a,b)=>Number(a.id)-Number(b.id));
 localStorage.setItem('j3m3_products',JSON.stringify(products));
 renderProducts();renderNewArrivals();renderAdmin();
 if(typeof refreshAdminInsights==='function')refreshAdminInsights();
 if(typeof refreshDevHealth==='function')refreshDevHealth();
}

// Admin table pagination: show at most 50 records per page in each section.
const adminPageState={};
function adminPage(key,rows,renderRow,emptyCols){const page=adminPageState[key]||1,size=50,total=Math.max(1,Math.ceil(rows.length/size)),safePage=Math.min(page,total);adminPageState[key]=safePage;const start=(safePage-1)*size,body=document.getElementById(({users:'admin-users',chats:'admin-chat-rows',orders:'admin-orders',cart:'admin-cart-activity',inventory:'admin-products'})[key]||key);if(body)body.innerHTML=rows.length?rows.slice(start,start+size).map((row,index)=>renderRow(row,start+index)).join(''):`<tr><td colspan="${emptyCols}">No records yet.</td></tr>`;const pager=document.getElementById(key+'-pages');if(pager)pager.innerHTML=total>1?`<button ${safePage===1?'disabled':''} onclick="changeAdminPage('${key}',${safePage-1})">Previous</button><span>Page ${safePage} of ${total} · ${rows.length} entries</span><button ${safePage===total?'disabled':''} onclick="changeAdminPage('${key}',${safePage+1})">Next</button>`:`<span>${rows.length} entries · 50 per page</span>`;}
function changeAdminPage(key,page){adminPageState[key]=page;({users:renderUsers,chats:renderAdminChats,orders:renderAdminOrders,cart:renderCartActivity,inventory:renderAdmin})[key]?.();}

function renderAdmin(){let t=document.getElementById("admin-products");if(!t)return;const q=(document.getElementById("inventory-search")?.value||"").trim().toLowerCase();const rows=products.filter(p=>[p.id,p.name,p.category].some(v=>String(v??"").toLowerCase().includes(q)));adminPage('inventory',rows,p=>`<tr><td>${products.indexOf(p)+1}</td><td>${safe(p.name)}</td><td><select aria-label="Change category for ${safe(p.name)}" onchange="changeProductCategory(${Number(p.id)},this.value)">${storeCategories().map(c=>`<option value="${safe(c)}" ${c===p.category?'selected':''}>${safe(c)}</option>`).join('')}</select></td><td>₱${money(p.price)}</td><td><span class="stock-status ${p.quantity>0?"in":"out"}">${p.quantity>0?"● In Stock":"● Out of Stock"}</span></td><td><div class="inventory-controls"><button type="button" onclick="adjustStock(${p.id},-1)" aria-label="Decrease stock">−</button><b>${p.quantity}</b><button type="button" onclick="adjustStock(${p.id},1)" aria-label="Increase stock">+</button></div></td><td><button type="button" class="secondary-button" onclick="viewProductSerials(${p.id})">View serials</button></td><td><button type="button" class="secondary-button" onclick="editProduct(${p.id})">Edit</button> <button type="button" onclick="deleteProduct(${p.id})">Delete</button></td></tr>`,8);document.getElementById("total-products").textContent=products.length;document.getElementById("total-categories").textContent=new Set(products.map(p=>p.category)).size}
async function changeProductCategory(id,newCategory){const p=products.find(x=>Number(x.id)===Number(id));if(!p||!storeCategories().includes(newCategory))return;const old=p.category;p.category=newCategory;try{await save();}catch(e){p.category=old;alert('Could not save the category. Please check your Supabase permissions.');return;}renderAdmin();renderProducts();renderNewArrivals();renderCategoryFilters();}
function renderAdminOrders(){refreshOrderDeadlines();let el=document.getElementById("admin-orders");if(!el)return;let orders=readStore("j3m3_orders",[]);adminPage('orders',orders,o=>`<tr><td>${safe(o.id)}</td><td>${safe(o.customer)}</td><td>${safe(o.items.map(x=>x.name+' × '+(x.quantity||1)).join(", "))}</td><td>₱${money(o.total)}</td><td>${safe(o.method)}</td><td>${safe(o.delivery||"Pickup")}<br>${o.delivery==='Delivery'?safe(o.deliveryArea==='local'?'Baguio City / La Trinidad':'Outside Baguio City / La Trinidad')+' · ':''}${safe(o.carrier||"Store pickup")}${o.delivery==='Pickup'?`<br><small>${safe(o.pickupLocation||'')}<br>Pickup: ${safe(o.pickupSchedule?.date||'Not selected')} at ${safe(o.pickupSchedule?.time||'Not selected')}</small>`:''}</td><td>${safe(o.plan==="down"?"Downpayment":"Full payment")}</td><td>₱${money(o.amountDueNow)}</td><td>${safe(o.status)}${o.deadline?`<br><small>Deadline: ${new Date(o.deadline).toLocaleString()}</small>`:""}</td><td><select onchange="setOrderStatus('${safe(o.id)}',this.value)"><option ${o.status==='Awaiting downpayment'?'selected':''}>Awaiting downpayment</option><option ${o.status==='Awaiting full payment'?'selected':''}>Awaiting full payment</option><option ${o.status==='Awaiting balance'?'selected':''}>Awaiting balance</option><option ${o.status==='Processing'?'selected':''}>Processing</option><option ${o.status==='Shipped'?'selected':''}>Shipped</option><option ${o.status==='Ready for pickup'?'selected':''}>Ready for pickup</option><option ${o.status==='Completed'?'selected':''}>Completed</option><option ${o.status==='Cancelled'?'selected':''}>Cancelled</option><option ${o.status==='Voided'?'selected':''}>Voided</option><option ${o.status==='Paid'?'selected':''}>Paid</option></select><br>${o.status==="Awaiting downpayment"?`<button type="button" onclick="confirmDownpayment('${safe(o.id)}')">Confirm downpayment</button>`:""} ${o.status!=="Paid"&&o.status!=="Voided"&&o.status!=="Cancelled"?`<button type="button" onclick="markOrderPaid('${safe(o.id)}')">Mark fully paid</button>`:""} ${!['Cancelled','Voided','Completed'].includes(o.status)?`<button type="button" class="danger-button" onclick="cancelOrder('${safe(o.id)}')">Cancel order</button>`:''} <button type="button" class="danger-button" onclick="deleteOrder('${safe(o.id)}')">Delete order</button></td></tr>`,10);renderCustomerOrders();}
function confirmDownpayment(id){let orders=readStore("j3m3_orders",[]),o=orders.find(x=>x.id===id);if(!o||o.status!=="Awaiting downpayment")return;if(!confirm("Confirm that the customer's downpayment has been received outside this demo?"))return;o.paidAmount=o.amountDueNow;o.balance=Math.max(0,o.total-o.paidAmount);o.status="Awaiting balance";o.downpaymentConfirmedAt=new Date().toISOString();o.deadline=new Date(Date.now()+7*24*60*60*1000).toISOString();writeStore("j3m3_orders",orders);renderAdminOrders();}
function markOrderPaid(id){let orders=readStore("j3m3_orders",[]),o=orders.find(x=>x.id===id);if(!o)return;if(o.status==="Voided"){alert("This order is already voided. Create a new order request.");return;}if(!confirm("Confirm that the full remaining payment has been received outside this demo?"))return;o.paidAmount=o.total;o.balance=0;o.status="Paid";o.paidAt=new Date().toISOString();writeStore("j3m3_orders",orders);renderAdminOrders();}
async function setOrderStatus(id,status){let orders=readStore("j3m3_orders",[]),o=orders.find(x=>x.id===id);if(!o)return;o.status=status;o.statusUpdatedAt=new Date().toISOString();writeStore("j3m3_orders",orders);if(window.j3m3Supabase){const {error}=await window.j3m3Supabase.from('orders').update({status,details:o}).eq('order_code',id);if(error)alert('Order status was updated in this browser but could not sync to Supabase: '+error.message);}renderAdminOrders();refreshAdminSummary();}
async function deleteOrder(id){const orders=readStore('j3m3_orders',[]),o=orders.find(x=>x.id===id);if(!o)return;if(!confirm('Permanently delete order '+id+'? This cannot be undone.'))return;if(window.j3m3Supabase){const {error}=await window.j3m3Supabase.from('orders').delete().eq('order_code',id);if(error){alert('Order was not deleted from Supabase: '+error.message);return;}}writeStore('j3m3_orders',orders.filter(x=>x.id!==id));renderAdminOrders();refreshAdminSummary();}
async function cancelOrder(id){const o=readStore('j3m3_orders',[]).find(x=>x.id===id);if(!o)return;if(['Completed','Cancelled','Voided'].includes(o.status)){alert('This order is already '+o.status+'.');return;}if(!confirm('Cancel order '+id+'?'))return;await setOrderStatus(id,'Cancelled');}
async function renderCustomerOrders(){let el=document.getElementById('customer-orders');if(!el)return;if(activeRole()!=="customer"){el.innerHTML='<p>Please sign in as Customer to view your orders.</p>';return;}let orders=readStore('j3m3_orders',[]).filter(o=>o.customer===activeEmail());if(window.j3m3Supabase){const {data:{user}}=await window.j3m3Supabase.auth.getUser();if(user){const {data,error}=await window.j3m3Supabase.from('orders').select('*').eq('customer_id',user.id).order('created_at',{ascending:false});if(!error&&data){orders=data.map(row=>row.details||{id:row.order_code,status:row.status,total:row.total,items:[],method:row.payment_method,delivery:row.fulfillment});}}}el.innerHTML=orders.length?orders.map(o=>`<article class="customer-order"><div><b>${safe(o.id)}</b><span class="order-state">${safe(o.status)}</span></div><p>${safe((o.items||[]).map(x=>x.name+' × '+(x.quantity||1)).join(', ')||'Order details are being processed.')}</p><small>${safe(o.delivery||'Pickup')} · ${safe(o.carrier||'Store pickup')} · ${safe(o.method||o.payment_method||'')}</small><p><b>₱${money(o.total)}</b></p>${o.deadline?`<small>Balance deadline: ${new Date(o.deadline).toLocaleString()}</small>`:''}</article>`).join(''):'<p>No orders found yet.</p>'; }
function renderCartActivity(){let el=document.getElementById("admin-cart-activity");if(!el)return;let rows=readStore("j3m3_cart_activity",[]);adminPage('cart',rows,x=>`<tr><td>${safe(x.name)}</td><td>${safe(x.product)}</td><td>₱${money(x.price)}</td><td>${safe(x.time)}</td><td>${safe(x.status)}</td></tr>`,5);}
async function adjustStock(id,delta){let p=products.find(x=>Number(x.id)===Number(id));if(!p)return;if(delta<0)await consumeAvailableSerial(id);p.quantity=Math.max(0,Number(p.quantity||0)+delta);devLog("INFO","Inventory quantity updated: "+p.name+" → "+p.quantity);p.stock=p.quantity>0?"In Stock":"Out of Stock";save();renderAdmin();renderProducts();renderNewArrivals();}
async function deleteProduct(id){const product=products.find(p=>Number(p.id)===Number(id));if(!product)return;if(!confirm(`Permanently delete Product ID ${Number(id)} — ${product.name}? This removes the product record from the store catalog.`))return;if(window.j3m3Supabase){try{await catalogSyncQueue;const {data:{user}}=await window.j3m3Supabase.auth.getUser();if(!user){alert('Please sign in with an Admin account before deleting products.');return;}const {data:deletedRows,error}=await window.j3m3Supabase.from('products').delete().eq('id',Number(id)).select('id');if(error)throw error;if(!deletedRows?.length)throw new Error('No database row was deleted. Check the product ID and Supabase DELETE policy.');}catch(error){console.error('Product delete failed:',error);alert('The product was not deleted from the database. Check Admin permissions and Supabase RLS, then try again.');return;}}const deletedIds=readStore('j3m3_deleted_product_ids_v212',[]).map(Number);if(!deletedIds.includes(Number(id)))deletedIds.push(Number(id));writeStore('j3m3_deleted_product_ids_v212',deletedIds);products=products.filter(p=>Number(p.id)!==Number(id));cart=cart.filter(p=>Number(p.id)!==Number(id));writeStore('j3m3_cart',cart);localStorage.setItem('j3m3_products',JSON.stringify(products));updateCart();renderAdmin();renderProducts();renderNewArrivals();refreshAdminInsights?.();refreshDevHealth?.();alert(`Product ID ${Number(id)} was removed from the catalog.`);}
document.getElementById("product-form")?.addEventListener("submit",e=>{e.preventDefault();let name=document.getElementById("product-name").value.trim(),description=document.getElementById("product-description").value.trim(),price=Number(document.getElementById("product-price").value),cat=(document.getElementById("product-category-custom")?.value.trim()||document.getElementById("product-category").value),file=document.getElementById("product-image").files[0],quantity=Math.max(0,Number(document.getElementById("product-quantity").value||0)),stock=quantity>0?"In Stock":"Out of Stock",isNew=document.getElementById("product-new").checked;if(!name||!description||price<=0||!cat){alert("Complete the product name, description, price, and category. Product photo is optional.");return}if(file){const ext=(file.name.split('.').pop()||'').toLowerCase();if(!['image/avif','image/webp','image/jpeg','image/png','image/gif'].includes(file.type)&&!['avif','webp','jpg','jpeg','png','gif'].includes(ext)){alert('Allowed image formats: AVIF, WEBP, JPEG, PNG, JPG and GIF.');return}}const addProduct=imageData=>{const nextId=Math.max(Number(localStorage.getItem('j3m3_next_product_id'))||1,products.reduce((max,p)=>Math.max(max,Number(p.id)||0),0)+1);localStorage.setItem('j3m3_next_product_id',String(nextId+1));const platform=document.getElementById('product-platform')?.value||'',memoryType=document.getElementById('product-memory-type')?.value||'';products.push({id:nextId,name,description,price,category:cat,image:imageData||'',stock,quantity,isNew,platform,memoryType,createdAt:new Date().toISOString()});save();e.target.reset();updateProductClassificationVisibility?.();renderAdmin();renderProducts();renderNewArrivals();alert(`Product added successfully. Product ID: ${nextId}`);};if(file){let reader=new FileReader();reader.onload=()=>addProduct(String(reader.result||''));reader.readAsDataURL(file);}else addProduct('');});
function storeCategories(){return [...new Set(['Laptop','Desktop','Accessories',...readStore('j3m3_categories',[]),...products.map(p=>p.category)].map(x=>String(x||'').trim()).filter(x=>x&&x.toLowerCase()!=='components'))].sort((a,b)=>a.localeCompare(b));}
async function renderCategoryManager(){const list=document.getElementById('admin-category-list');if(!list)return;if(window.j3m3Supabase){const {data}=await window.j3m3Supabase.from('product_categories').select('name').order('name');if(data?.length){const existing=readStore('j3m3_categories',[]);writeStore('j3m3_categories',[...new Set([...existing,...data.map(x=>x.name)])]);}}list.innerHTML=storeCategories().map(c=>`<li>${safe(c)} <button type="button" onclick="removeStoreCategory('${safe(c).replace(/'/g,"\\'")}')">Remove custom</button></li>`).join('');const select=document.getElementById('product-category');if(select){const val=select.value;select.innerHTML='<option value="">Choose a category</option>'+storeCategories().map(c=>`<option value="${safe(c)}">${safe(c)}</option>`).join('');select.value=val;}}
async function addStoreCategory(){const input=document.getElementById('new-category-name');const name=(input?.value||'').trim();if(!name)return;let cats=readStore('j3m3_categories',[]);if(!cats.some(c=>c.toLowerCase()===name.toLowerCase()))cats.push(name);writeStore('j3m3_categories',cats);if(window.j3m3Supabase){const {error}=await window.j3m3Supabase.from('product_categories').upsert({name},{onConflict:'name'});if(error)console.warn('Category sync:',error.message);}if(input)input.value='';renderCategoryManager();renderCategoryFilters();}
async function removeStoreCategory(name){if(products.some(p=>p.category===name)){alert('This category is used by products. Reassign those products before removing it.');return;}writeStore('j3m3_categories',readStore('j3m3_categories',[]).filter(c=>c!==name));if(window.j3m3Supabase)await window.j3m3Supabase.from('product_categories').delete().eq('name',name);renderCategoryManager();}
async function refreshAdminInsights(){const set=(id,v)=>{const e=document.getElementById(id);if(e)e.textContent=v;};const localOrders=readStore('j3m3_orders',[]),localMsgs=chatHistory();set('insight-registrations',getUsers().length);set('insight-messages',localMsgs.length);set('insight-orders',localOrders.length);set('insight-reservations',localOrders.filter(o=>o.delivery==='Pickup'&&o.pickupSchedule?.date).length);set('insight-pageviews',readStore('j3m3_page_views',[]).length);if(!window.j3m3Supabase)return;try{const db=window.j3m3Supabase;const [u,m,o,v]=await Promise.all([db.from('profiles').select('id',{count:'exact',head:true}),db.from('messages').select('id',{count:'exact',head:true}),db.from('orders').select('id,details',{count:'exact'}),db.from('page_views').select('id',{count:'exact',head:true})]);if(!u.error)set('insight-registrations',u.count||0);if(!m.error)set('insight-messages',m.count||0);if(!o.error){set('insight-orders',o.count||0);set('insight-reservations',(o.data||[]).filter(row=>(row.details||{}).delivery==='Pickup').length);}if(!v.error)set('insight-pageviews',v.count||0);}catch(e){console.warn('Admin insights:',e.message);}}
async function trackPageView(){const row={path:location.pathname,referrer:document.referrer||'',created_at:new Date().toISOString()};let a=readStore('j3m3_page_views',[]);a.unshift(row);writeStore('j3m3_page_views',a.slice(0,500));if(window.j3m3Supabase){const {data:{user}}=await window.j3m3Supabase.auth.getUser();await window.j3m3Supabase.from('page_views').insert({user_id:user?.id||null,path:row.path,referrer:row.referrer});}}
function getUsers(){try{const raw=localStorage.getItem('j3m3_users');const users=raw?JSON.parse(raw):[];return Array.isArray(users)?users:[]}catch{return []}}
function saveUsers(users){localStorage.setItem('j3m3_users',JSON.stringify(users))}

async function resetCustomerPassword(email){const target=String(email||'').trim().toLowerCase();if(!target||!/^\S+@\S+\.\S+$/.test(target)){alert('Enter a valid registered customer email.');return;}if(!window.j3m3Supabase){alert('Supabase is unavailable.');return;}if(!confirm('Send a secure password-reset email to '+target+'? The customer will choose their own new password.'))return;const {error}=await window.j3m3Supabase.auth.resetPasswordForEmail(target,{redirectTo:window.location.origin+'/login.html'});if(error){alert('Could not send reset email: '+error.message);return;}alert('Password-reset email requested for '+target+'. Ask the customer to check their inbox and spam folder.');}
window.addEventListener('DOMContentLoaded',()=>{if(!window.j3m3Supabase)return;window.j3m3Supabase.auth.onAuthStateChange(async(event)=>{if(event==='PASSWORD_RECOVERY'){const panel=document.getElementById('password-recovery-panel');if(panel)panel.hidden=false;}if(event==='SIGNED_IN'&&document.getElementById('admin-applications'))renderUsers();});const form=document.getElementById('password-recovery-form');if(form)form.addEventListener('submit',async e=>{e.preventDefault();const password=document.getElementById('recovery-new-password').value;if(password.length<8){alert('Use at least 8 characters.');return;}const {error}=await window.j3m3Supabase.auth.updateUser({password});if(error){alert('Could not update password: '+error.message);return;}alert('Password updated. You can now sign in with your new password.');form.reset();document.getElementById('password-recovery-panel').hidden=true;await window.j3m3Supabase.auth.signOut();});});


async function renderUsers(){
 const appBody=document.getElementById('admin-applications');
 const localBody=document.getElementById('admin-users');
 if(!appBody&&!localBody)return;
 if(!window.j3m3Supabase){
  if(appBody)appBody.innerHTML='<tr><td colspan="6">Supabase connection is required to review live account applications.</td></tr>';
  if(localBody)localBody.innerHTML='<tr><td colspan="7">Connect Supabase to load registered accounts.</td></tr>';
  return;
 }
 const {data,error}=await window.j3m3Supabase.rpc('j3m3_admin_list_accounts');
 if(error){
  const msg=safe(error.message||'Unknown Supabase error');
  if(appBody)appBody.innerHTML=`<tr><td colspan="6">Could not load applications: ${msg}. Run supabase/v3.7-registration-and-serials.sql.</td></tr>`;
  if(localBody)localBody.innerHTML=`<tr><td colspan="7">Could not load accounts: ${msg}</td></tr>`;
  return;
 }
 const accounts=data||[];
 const pending=accounts.filter(u=>u.approval_status==='pending'&&u.registration_completed_at);
 if(appBody)appBody.innerHTML=pending.length?pending.map(u=>`<tr><td>${safe(u.full_name||'')}</td><td>${safe(u.email||'')}</td><td>${safe(u.requested_role||'customer')}</td><td>${safe(u.contact_number||'')}</td><td>${safe(u.created_at||'')}</td><td><button type="button" class="cta" onclick="reviewRegistrationApplication('${u.id}','approve')">Accept</button> <button type="button" class="danger-button" onclick="reviewRegistrationApplication('${u.id}','reject')">Reject</button></td></tr>`).join(''):'<tr><td colspan="6">No pending applications.</td></tr>';
 const active=accounts; // Show every Supabase Auth account, including pending or incomplete registrations.
 if(localBody)adminPage('users',active,(u)=>`<tr><td>${safe(u.full_name||'')}</td><td>${safe(u.email||'')}</td><td>${safe(u.contact_number||'')}</td><td>${safe(u.address||'')}</td><td>${safe(u.role||'')}</td><td>${safe(u.created_at||'')}</td><td>${u.role==='owner'?'Owner account':u.approval_status==='active'?'Approved':u.approval_status==='pending'?'Pending approval':u.approval_status==='rejected'?'Rejected':'Incomplete registration'}</td></tr>`,7);
 const total=accounts.length;
 ['total-users','total-users-page','insight-registrations'].forEach(id=>{const el=document.getElementById(id);if(el)el.textContent=String(total);});
}
async function reviewRegistrationApplication(userId,decision){
 if(!['approve','reject'].includes(decision))return;
 const action=decision==='approve'?'accept':'reject';
 if(!confirm('Are you sure you want to '+action+' this registration application?'))return;
 const {error}=await window.j3m3Supabase.rpc('j3m3_review_application',{p_user_id:userId,p_decision:decision});
 if(error){alert('Could not '+action+' the application: '+error.message);return;}
 alert('Application '+(decision==='approve'?'accepted. The account is now active.':'rejected.') );
 await renderUsers();
}

function roleCount(users, role, exceptIndex=-1){return users.filter((u,i)=>i!==exceptIndex&&u.role===role).length;}
function roleLimit(role){return role==='developer'?1:role==='admin'?4:Infinity;}
function roleAvailable(users,role,exceptIndex=-1){return role==='customer'||role==='pending'||roleCount(users,role,exceptIndex)<roleLimit(role);}
function assignUserRole(index,role){let users=getUsers();if(!users[index])return;if(!roleAvailable(users,role,index)){alert(role==='developer'?'Developer account limit reached (maximum 1).':'Admin account limit reached (maximum 4).');renderUsers();return}users[index].role=role;saveUsers(users);renderUsers();}
function deleteUser(index){let users=getUsers();if(!users[index])return;if(!confirm('Delete this account permanently from this browser demo?'))return;users.splice(index,1);saveUsers(users);renderUsers();}


// Version 2.2: local developer telemetry. This is diagnostic demo data only;
// live payment/courier/webhook/server monitoring requires backend integrations.
function devRead(key,fallback){try{return JSON.parse(localStorage.getItem(key)||JSON.stringify(fallback))}catch{return fallback}}
function devWrite(key,value){localStorage.setItem(key,JSON.stringify(value))}
function devLog(level,event){let rows=devRead('j3m3_dev_logs',[]);rows.unshift({time:new Date().toLocaleString(),level,event:String(event)});devWrite('j3m3_dev_logs',rows.slice(0,100));}
function recordSearch(term){term=String(term||'').trim();if(!term)return;let rows=devRead('j3m3_search_analytics',[]);let matches=products.filter(p=>(p.name+' '+p.category).toLowerCase().includes(term.toLowerCase()));rows.unshift({term,results:matches.length,time:new Date().toLocaleTimeString()});devWrite('j3m3_search_analytics',rows.slice(0,50));}
let searchDebounce;
document.getElementById('search')?.addEventListener('input',e=>{clearTimeout(searchDebounce);searchDebounce=setTimeout(()=>recordSearch(e.target.value),450)});
window.addEventListener('error',e=>devLog('ERROR',e.message||'JavaScript error'));
function refreshDevHealth(){
 const set=(id,v)=>{let el=document.getElementById(id);if(el)el.textContent=v};
 let quantities=products.map(p=>Number(p.quantity));
 set('dev-product-count',products.length);set('dev-low-stock',quantities.filter(q=>q>0&&q<=3).length);set('dev-out-stock',quantities.filter(q=>q===0).length);set('dev-negative-stock',quantities.filter(q=>q<0).length);
 set('stock-health-text',quantities.some(q=>q<0)?'Warning: negative stock quantity detected.':'All product quantities are zero or positive.');
 let searches=devRead('j3m3_search_analytics',[]);set('dev-search-count',searches.length);set('dev-zero-search',searches.filter(x=>x.results===0).length);
 let searchRows=document.getElementById('dev-search-rows');if(searchRows)searchRows.innerHTML=searches.length?searches.slice(0,8).map(x=>`<tr><td>${safe(x.term)}</td><td>${x.results}</td><td>${safe(x.time)}</td></tr>`).join(''):'<tr><td colspan="3">No searches recorded yet.</td></tr>';
 let logs=devRead('j3m3_dev_logs',[]);set('dev-api-errors',logs.filter(x=>x.level==='ERROR'||x.level==='WARN').length);set('checkout-error-count',logs.filter(x=>/checkout|cart|stock conflict|shipping/i.test(x.event)).length);
 let logRows=document.getElementById('dev-log-rows');if(logRows)logRows.innerHTML=logs.length?logs.slice(0,12).map(x=>`<tr><td>${safe(x.time)}</td><td>${safe(x.level)}</td><td>${safe(x.event)}</td></tr>`).join(''):'<tr><td colspan="3">No system events recorded.</td></tr>';
 let nav=performance.getEntriesByType?.('navigation')?.[0];set('dev-load-time',nav?Math.round(nav.loadEventEnd-nav.startTime)+' ms':'Unavailable');
 let failed=devRead('j3m3_failed_logins',0);set('dev-failed-logins',failed);
}
function clearDevLogs(){if(!confirm('Clear local developer logs and search analytics?'))return;localStorage.removeItem('j3m3_dev_logs');localStorage.removeItem('j3m3_search_analytics');refreshDevHealth();}
function devClearCache(){let keys=['j3m3_search_analytics','j3m3_dev_temporary_cache'];keys.forEach(k=>localStorage.removeItem(k));devLog('INFO','Developer cleared temporary demo cache');refreshDevHealth();alert('Temporary demo cache cleared. Product catalog and account records were retained.');}
function devToggleMaintenance(){let enabled=localStorage.getItem('j3m3_demo_maintenance')!=='true';localStorage.setItem('j3m3_demo_maintenance',String(enabled));let b=document.getElementById('maintenance-toggle'),s=document.getElementById('maintenance-state');if(b)b.textContent=enabled?'Disable maintenance mode':'Enable maintenance mode';if(s)s.textContent=enabled?'Enabled (local demo flag only)':'Currently disabled';devLog('INFO','Maintenance mode '+(enabled?'enabled':'disabled')+' in this browser demo');}
function devReindexSearch(){let index=products.map(p=>({id:p.id,name:p.name,category:p.category,terms:(p.name+' '+p.category).toLowerCase()}));sessionStorage.setItem('j3m3_demo_search_index',JSON.stringify(index));let el=document.getElementById('reindex-state');if(el)el.textContent='Local index rebuilt: '+index.length+' products.';let st=document.getElementById('dev-index-status');if(st)st.textContent='Rebuilt';devLog('INFO','Local product search index rebuilt ('+index.length+' products)');refreshDevHealth();}

function toggleChatbot(){document.getElementById("chatbot-panel")?.classList.toggle("open");renderChatHistory();}
function chooseChatTopic(topic){const el=document.getElementById('chat-topic');if(!el)return;el.value=topic;const label=document.getElementById('chat-topic-label');if(label)label.textContent=topic==='products'?'Product questions':'Tech support';const prompt=document.getElementById('chat-input');if(prompt)prompt.placeholder=topic==='products'?'Ask about products, price, or stock...':'Describe your tech problem...';}
function chatHistory(){return readStore('j3m3_chat_messages',[])}
function renderChatHistory(){let log=document.getElementById('chat-messages');if(!log)return;let rows=chatHistory().filter(m=>m.customer===activeEmail());let info=storeInfo();log.innerHTML=`<div class="chat-msg bot-msg"><small>Inquiry ID: ${safe(activeEmail())} · ${activeRole()==='customer'?'Customer':'Guest'}</small></div>`+rows.map(m=>`<div class="chat-msg ${m.from==='customer'?'user-msg':m.from==='admin'?'admin-msg':'bot-msg'}"><small>${safe(m.from==='admin'?(m.senderName||'J3M3 Staff'):m.from==='bot'?'J3M3 Assistant':'You')} · ${safe(m.time)}</small><br>${safe(m.text||'')}${m.file?`<br><a href="${m.file}" target="_blank" rel="noopener">${safe(m.fileName||'Open attachment')}</a>`:''}</div>`).join('')||'<div class="chat-msg bot-msg">Hi! Welcome to J3M3. Ask about our store location, hours, products, delivery, or payments.</div>';if(info.photo)log.insertAdjacentHTML('beforeend',`<div class="chat-msg bot-msg"><b>Visit our shop</b><br><img src="${info.photo}" alt="J3M3 shop" style="max-width:100%;max-height:130px;border-radius:6px;margin-top:6px"><br>${safe(info.address)}${info.map?`<br><a href="${safe(info.map)}" target="_blank" rel="noopener">Open Google Maps ↗</a>`:''}</div>`);log.scrollTop=log.scrollHeight;}
function botReply(q){let low=q.toLowerCase(),info=storeInfo(),topic=document.getElementById('chat-topic')?.value||'products';if(topic==='tech'){if(/(slow|lag|hang|freeze|overheat|hot|temperature)/.test(low))return 'For performance or overheating concerns, tell us your device model, when the issue started, and what apps/tasks trigger it. Avoid opening the device yourself; our tech staff can assess it.';if(/(blue screen|no display|black screen|boot|not turn|wont turn|won.t turn|power)/.test(low))return 'For startup/display issues, please share the exact device model, any error message, and whether power indicators or fans turn on. Our technician can help narrow it down.';if(/(wifi|internet|network|driver|printer|install|software)/.test(low))return 'Please share your device model, operating system, and the exact error or symptom. We can guide you through safe troubleshooting or recommend a service check.';return 'You are in Tech Support. Please describe the device model, the issue, and any error message. Do not share passwords or verification codes.';}if(/(location|address|where.*shop|where.*store|saan.*shop|saan.*store)/.test(low))return `Our shop location: ${info.address}. Google Maps: ${info.map||`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(info.address)}`}. Please confirm the exact pin/address before travelling.`;if(/(hour|open|close|schedule|oras)/.test(low))return `Store hours: ${info.hours}. Please message us first on holidays to confirm availability.`;if(/(pickup|pick up|pick-up)/.test(low))return `For store pickup, please collect your order at: ${info.address}. Wait for the order status “Ready for pickup” before visiting.`;if(/(delivery|lbc|bus|ship)/.test(low))return 'Delivery choices are Via LBC or Bus. Select your preferred option at checkout. Shipping fees and arrival estimates must be confirmed by store staff.';if(/(payment|gcash|maya|downpayment|down payment)/.test(low))return 'Payment options are shown at checkout. You can choose full payment or downpayment (minimum ₱1,000). After the downpayment is confirmed, the remaining balance is due within 7 days or the reservation is voided.';if(/(stock|available|availability)/.test(low))return 'Check the In Stock label on each product. Exact stock quantities are visible only to store admins.';if(/(return|refund|cancel)/.test(low))return 'For cancellations, returns, or refunds, please contact store staff so they can review your order.';if(/(hello|hi|good morning|good afternoon|good evening)/.test(low))return 'Hello! Welcome to J3M3 Computer Store. I can help with location, store hours, products, delivery, and payments.';return 'Thanks for your message! I can answer questions about our location, store hours, pickup, LBC/Bus delivery, products, and payment rules. For a specific order, our staff will need to assist.';}
async function persistCustomerMessage(text,fileData='',fileName=''){
 if(!window.j3m3Supabase)return;
 const {data:{user}}=await window.j3m3Supabase.auth.getUser();
 const guestRef=activeEmail()||('GUEST-'+Date.now());
 let query=window.j3m3Supabase.from('conversations').select('id').order('created_at',{ascending:false}).limit(1);
 query=user?query.eq('customer_id',user.id):query.eq('guest_reference',guestRef);
 let {data:conv,error}=await query.maybeSingle();if(error)throw error;
 if(!conv){
   const payload=user?{customer_id:user.id}:{guest_reference:guestRef,guest_name:'Website guest'};
   const created=await window.j3m3Supabase.from('conversations').insert(payload).select('id').single();
   if(created.error)throw created.error;conv=created.data;
 }
 const {error:messageError}=await window.j3m3Supabase.from('messages').insert({conversation_id:conv.id,sender_id:user?.id||null,sender_role:user?'customer':'guest',body:text||('Attachment: '+fileName),attachment_url:null});
 if(messageError)throw messageError;
}
function storeChatMessage(text,fileData='',fileName=''){
 let rows=chatHistory(),customer=activeEmail(),now=new Date().toLocaleString();
 rows.push({customer,reference:customer,visitorType:activeRole()==='customer'?'customer':'guest',from:'customer',text,time:now,file:fileData,fileName});
 if(text.trim())rows.push({customer,from:'bot',text:botReply(text),time:new Date().toLocaleString()});
 writeStore('j3m3_chat_messages',rows.slice(-500));renderChatHistory();
 if(document.getElementById('admin-chat-rows'))renderAdminChats();
 persistCustomerMessage(text,fileData,fileName).catch(err=>console.warn('Could not sync customer message to admin inbox:',err.message));
}
function sendChat(){let input=document.getElementById('chat-input'),fileInput=document.getElementById('chat-attachment');if(!input)return;let q=input.value.trim(),file=fileInput?.files?.[0];if(!q&&!file)return;if(file){if(file.size>2*1024*1024){alert('Maximum attachment size is 2 MB.');return;}if(!/^image\/(png|jpeg|gif|webp)$|^application\/pdf$|^text\/plain$/.test(file.type)){alert('Allowed attachments: PNG, JPG/JPEG, GIF, WEBP, PDF, or TXT.');return;}let reader=new FileReader();reader.onload=()=>{storeChatMessage(q,reader.result,file.name);input.value='';fileInput.value='';};reader.readAsDataURL(file);}else{storeChatMessage(q);input.value='';}}
function addChatEmoji(emoji){let input=document.getElementById('chat-input');if(input){input.value+=emoji;input.focus();}}
function renderAdminChats(){let el=document.getElementById('admin-chat-rows');if(!el)return;let rows=chatHistory(),customers=[...new Set(rows.map(m=>m.customer).filter(Boolean))];let select=document.getElementById('reply-customer'),previous=select?.value;if(select){select.innerHTML='<option value="">Choose a customer</option>'+customers.map(c=>`<option value="${safe(c)}">${safe(c)}${String(c).startsWith('GUEST-')?' · Guest inquiry':' · Customer'}</option>`).join('');if(customers.includes(previous))select.value=previous;else if(customers.length)select.value=customers[customers.length-1];}adminPage('chats',rows.slice().reverse(),m=>`<tr><td>${safe(m.customer)}</td><td>${safe(m.from==='customer'?'Customer':m.from==='bot'?'Auto-reply':(m.senderName||'Admin'))}</td><td>${safe(m.text||'(attachment)')}</td><td>${m.file?`<a href="${m.file}" target="_blank" rel="noopener">${safe(m.fileName||'View file')}</a>`:'—'}</td><td>${safe(m.time)}</td></tr>`,5);let thread=document.getElementById('admin-chat-thread'),who=select?.value;if(thread){let messages=rows.filter(m=>m.customer===who);thread.innerHTML=who?(messages.map(m=>`<div class="chat-msg ${m.from==='customer'?'user-msg':m.from==='admin'?'admin-msg':'bot-msg'}"><small>${safe(m.from==='admin'?(m.senderName||'Admin'):m.from)} · ${safe(m.time)}</small><br>${safe(m.text||'(attachment)')}${m.file?`<br><a href="${m.file}" target="_blank" rel="noopener">${safe(m.fileName||'Open attachment')}</a>`:''}</div>`).join('')||'No messages yet.'):'Select a customer to open the conversation.';}} 
function sendAdminReply(){let target=document.getElementById('reply-customer'),input=document.getElementById('admin-chat-reply');if(!target||!input||!target.value||!input.value.trim()){alert('Select a customer and enter your reply.');return;}let rows=chatHistory();const nickname=sessionStorage.getItem('j3m3_admin_nickname')||'J3M3 Admin';rows.push({customer:target.value,reference:target.value,from:'admin',senderName:nickname,text:input.value.trim(),time:new Date().toLocaleString()});writeStore('j3m3_chat_messages',rows.slice(-500));input.value='';renderAdminChats();alert('Reply added to this customer conversation.');}
function savePaymentSettings(){const fields=[['gcash','GCash','pay-gcash-enabled','pay-gcash-details','pay-gcash-link'],['maya','Maya','pay-maya-enabled','pay-maya-details','pay-maya-link']];const list=fields.map(([id,name,enabled,details,linkId])=>({id,name,enabled:!!document.getElementById(enabled)?.checked,details:document.getElementById(details)?.value.trim()||`Pay securely using ${name} via PayMongo Checkout.`,link:document.getElementById(linkId)?.value.trim()||''}));if(!list.some(x=>x.enabled)){alert('Enable GCash or Maya before saving.');return;}if(list.some(x=>x.link&&!/^https:\/\//i.test(x.link))){alert('Payment links must begin with https://');return;}writeStore('j3m3_payment_settings',list);renderPaymentChoices();alert('GCash and Maya settings saved. Live checkout also requires PAYMONGO_SECRET_KEY in Netlify environment variables.');}
function loadPaymentSettings(){const saved=paymentOptions();const map={gcash:['pay-gcash-enabled','pay-gcash-details','pay-gcash-link'],maya:['pay-maya-enabled','pay-maya-details','pay-maya-link']};for(const item of saved){let ids=map[item.id];if(!ids)continue;let a=document.getElementById(ids[0]),b=document.getElementById(ids[1]),c=document.getElementById(ids[2]);if(a)a.checked=!!item.enabled;if(b)b.value=item.details||'';if(c)c.value=item.link||'';}renderPaymentChoices();}
function downloadProductCatalog(){const source='// J3M3 Computer Store product catalog export\n// Replace the starter catalog in script.js with this array when deploying source updates.\nconst exportedProducts = '+JSON.stringify(products,null,2)+';\n';const blob=new Blob([source],{type:'text/javascript'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='j3m3-products-catalog.js';a.click();URL.revokeObjectURL(url);}
function renderStoreProfile(){let info=storeInfo(),photo=document.getElementById('store-photo-preview'),map=document.getElementById('store-map-preview');if(photo)photo.innerHTML=info.photo?`<img src="${info.photo}" alt="J3M3 shop photo">`:'';if(map){let url=info.map||'';map.innerHTML=url?`<a href="${safe(url)}" target="_blank" rel="noopener">Open Google Maps location ↗</a>`+(url.includes('/maps/embed')?`<iframe src="${safe(url)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`:'')+(info.address?`<iframe src="https://www.google.com/maps?q=${encodeURIComponent(info.address)}&output=embed" loading="lazy"></iframe>`:'') : (info.address?`<iframe src="https://www.google.com/maps?q=${encodeURIComponent(info.address)}&output=embed" loading="lazy"></iframe>`:'');}}
function saveStoreInfo(){let address=document.getElementById('store-address')?.value.trim(),hours=document.getElementById('store-hours')?.value.trim(),map=document.getElementById('store-map')?.value.trim(),file=document.getElementById('store-photo')?.files?.[0],old=storeInfo();if(!address||!hours){alert('Please enter both the shop address and store hours.');return;}if(map&&!/^https:\/\/(www\.)?(google\.[a-z.]+\/maps|maps\.app\.goo\.gl)/i.test(map)){alert('Please use a valid Google Maps share or embed link.');return;}const save=photo=>{writeStore('j3m3_store_info',{address,hours,map,photo:photo||old.photo||''});renderStoreProfile();alert('Store address, hours, map and shop photo information saved.');};if(file){if(!/^image\/(png|jpeg|webp|gif)$/.test(file.type)||file.size>3*1024*1024){alert('Use PNG, JPG, WEBP or GIF up to 3 MB.');return;}let r=new FileReader();r.onload=()=>save(r.result);r.readAsDataURL(file);}else save(old.photo);}
function toggleEmojiPicker(){let p=document.getElementById('emoji-picker');if(p)p.hidden=!p.hidden;}

function runDiagnostic(){let el=document.getElementById("diagnostic-result");if(el)el.textContent="J3M3 FRONTEND CHECK\nHTML: Loaded\nCSS: Connected\nJavaScript: Running\nLocal storage: Available\nProducts: "+products.length+"\nDatabase: Not connected\nStatus: Demo mode"}
// Demo role login. This is only a front-end demonstration; use Supabase Auth
// and Row Level Security before deploying a real store.
function requirePortalRole(expectedRole) {
  const required = document.body.dataset.requiredRole;
  if (!required) return;
  const activeRole = sessionStorage.getItem("j3m3_demo_role");
  if (activeRole !== expectedRole) {
    location.replace("login.html?role=" + encodeURIComponent(expectedRole));
  }
}
function logoutDemo() {
  sessionStorage.removeItem("j3m3_demo_role");
  sessionStorage.removeItem("j3m3_demo_email");
  sessionStorage.removeItem("j3m3_user_id");
  if (window.j3m3Supabase?.auth) {
    window.j3m3Supabase.auth.signOut().finally(() => { location.replace("index.html"); });
  } else {
    location.replace("index.html");
  }
}
async function prepareProfilePhoto(file){
 if(!file)return '';
 if(!['image/jpeg','image/png','image/webp'].includes(file.type)){throw new Error('Profile picture must be JPG, PNG, or WEBP.');}
 if(file.size>5*1024*1024)throw new Error('Please choose an image smaller than 5 MB.');
 const source=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(new Error('Could not read the selected image.'));reader.readAsDataURL(file);});
 const img=await new Promise((resolve,reject)=>{const imageEl=new Image();imageEl.onload=()=>resolve(imageEl);imageEl.onerror=()=>reject(new Error('Selected file is not a valid image.'));imageEl.src=source;});
 const canvas=document.createElement('canvas'),max=320,scale=Math.min(1,max/Math.max(img.width,img.height));canvas.width=Math.max(1,Math.round(img.width*scale));canvas.height=Math.max(1,Math.round(img.height*scale));canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);
 let quality=.68,data=canvas.toDataURL('image/jpeg',quality);while(data.length>200000&&quality>.3){quality-=.08;data=canvas.toDataURL('image/jpeg',quality);}if(data.length>200000)throw new Error('This picture is too large after resizing. Please choose a smaller image.');return data;
}
async function uploadPendingProfilePhoto(userId){
 const pending=localStorage.getItem('j3m3_pending_profile_photo');if(!pending||!window.j3m3Supabase)return;
 try{const blob=await (await fetch(pending)).blob();const path=`${userId}/profile-${Date.now()}.jpg`;const {error:uploadError}=await window.j3m3Supabase.storage.from('profile-photos').upload(path,blob,{contentType:'image/jpeg',upsert:true});if(uploadError)throw uploadError;const {data}=window.j3m3Supabase.storage.from('profile-photos').getPublicUrl(path);const {error:updateError}=await window.j3m3Supabase.rpc('j3m3_set_avatar_url',{new_avatar_url:data.publicUrl});if(updateError)throw updateError;localStorage.removeItem('j3m3_pending_profile_photo');}catch(err){console.warn('Profile picture upload is pending:',err.message);alert('Your account is signed in, but the profile picture could not be uploaded yet. Please check the profile-photos bucket setup and sign in again.');}
}
function syncCustomerHeader(){const role=activeRole(),login=document.getElementById('customer-login-link'),account=document.getElementById('view-account-button');if(login)login.hidden=role==='customer';if(account)account.hidden=role!=='customer';}

let j3m3OAuthUser = null;
async function signInWithSocial(provider, flow='login'){
 if(!window.j3m3Supabase){alert('Supabase is unavailable.');return;}
 localStorage.setItem('j3m3_oauth_flow',flow);
 const options={redirectTo:window.location.origin+'/login.html',scopes:provider==='facebook'?'email':'openid email profile'};
 const {error}=await window.j3m3Supabase.auth.signInWithOAuth({provider,options});
 if(error){localStorage.removeItem('j3m3_oauth_flow');alert('Could not continue with '+provider+': '+error.message);}
}
function showOAuthRegistration(user){
 j3m3OAuthUser=user;
 const loginForm=document.getElementById('login-form');
 const signupForm=document.getElementById('signup-form');
 const first=document.getElementById('signup-step-1');
 const second=document.getElementById('signup-step-2');
 const email=document.getElementById('signup-email');
 const password=document.getElementById('signup-password');
 const divider=document.querySelector('.signup-divider');
 if(loginForm)loginForm.hidden=true;
 document.querySelectorAll('.login-panel > .social-auth').forEach(el=>el.hidden=true);
 if(divider)divider.hidden=true;
 if(signupForm)signupForm.hidden=false;
 if(first)first.hidden=true;
 if(second)second.hidden=false;
 if(email){email.value=user.email||'';email.readOnly=true;email.required=!!user.email;}
 if(password){password.required=false;password.disabled=true;}
 const role=document.getElementById('signup-role');
 if(role){role.value='customer';role.disabled=false;}
 const name=document.getElementById('signup-name');
 if(name&&!name.value)name.value=user.user_metadata?.full_name||user.user_metadata?.name||'';
 const facebook=document.getElementById('signup-facebook');
 if(facebook&&!facebook.value)facebook.value=user.user_metadata?.full_name||user.user_metadata?.name||'';
 const title=document.querySelector('.login-panel h2');
 if(title)title.textContent='Complete your J3M3 registration';
 const note=document.getElementById('oauth-registration-note');
 if(note)note.hidden=false;
 if(!user.email){alert('Facebook/Google did not provide an email address. Enable the email permission for the provider, or register using email and password.');}
}
async function finishOAuthSignIn(){
 if(!window.j3m3Supabase)return;
 const {data:{user}}=await window.j3m3Supabase.auth.getUser();
 if(!user)return;
 const flow=localStorage.getItem('j3m3_oauth_flow')||'login';
 localStorage.removeItem('j3m3_oauth_flow');
 let profile=null,profileError=null;
 for(let attempt=0;attempt<5;attempt++){
  const result=await window.j3m3Supabase.from('profiles').select('role,approval_status,requested_role,registration_completed_at,application_expires_at').eq('id',user.id).maybeSingle();
  profile=result.data;profileError=result.error;
  if(profile||profileError)break;
  await new Promise(resolve=>setTimeout(resolve,350));
 }
 if(profileError){alert('Could not load your account profile. Run the Version 3.7 Supabase migration, then try again. Details: '+profileError.message);return;}
 if(!user.email){await window.j3m3Supabase.auth.signOut();alert('Your social provider did not share an email address. Enable email permission or use email/password registration.');return;}
 if(profile&&profile.application_expires_at&&new Date(profile.application_expires_at).getTime()<Date.now()&&!profile.registration_completed_at){
  await window.j3m3Supabase.auth.signOut();
  alert('Your 24-hour registration window has expired. This email will have a 4-hour cooldown before a new registration can be submitted.');
  return;
 }
 if(!profile||!profile.registration_completed_at){
  showOAuthRegistration(user);
  return;
 }
 if(profile.approval_status==='pending'){
  await window.j3m3Supabase.auth.signOut();
  alert('Your registration is complete and is waiting for admin approval. You will be able to sign in after it is accepted.');
  return;
 }
 if(profile.approval_status==='rejected'){
  await window.j3m3Supabase.auth.signOut();
  alert('Your application was not approved. Please contact J3M3 Computer Store for assistance.');
  return;
 }
 const role=profile.role;
 sessionStorage.setItem('j3m3_demo_role',role);
 sessionStorage.setItem('j3m3_demo_email',user.email||'');
 sessionStorage.setItem('j3m3_user_id',user.id);
 location.href=role==='admin'||role==='owner'?'admin.html':role==='developer'?'developer.html':'index.html';
}
function initLoginPage(){
 const loginForm=document.getElementById('login-form'),signupForm=document.getElementById('signup-form');
 const photoInput=document.getElementById('signup-photo'),photoPreview=document.getElementById('signup-photo-preview');
 if(photoInput&&photoPreview)photoInput.addEventListener('change',async()=>{photoPreview.innerHTML='';const file=photoInput.files?.[0];if(!file)return;try{const data=await prepareProfilePhoto(file);photoPreview.innerHTML=`<img src="${data}" alt="Profile picture preview">`;}catch(err){photoInput.value='';alert(err.message);}});
 if(location.pathname.endsWith('login.html'))finishOAuthSignIn();document.querySelectorAll('[data-oauth-provider]').forEach(btn=>btn.addEventListener('click',()=>signInWithSocial(btn.dataset.oauthProvider,btn.dataset.oauthFlow||'login')));if(loginForm){loginForm.addEventListener('submit',async e=>{e.preventDefault();let email=document.getElementById('login-email').value.trim().toLowerCase(),password=document.getElementById('login-password').value,chosenRole=document.getElementById('login-role').value;
  if(window.j3m3Supabase){const {data,error}=await window.j3m3Supabase.auth.signInWithPassword({email,password});if(error){alert('Sign-in failed: '+error.message);return;}if(!data.user.email_confirmed_at){await window.j3m3Supabase.auth.signOut();alert('Please confirm your email using the verification link sent to your registered email before signing in.');return;}let profile=null,profileError=null;const direct=await window.j3m3Supabase.from('profiles').select('id,role,full_name,approval_status,requested_role,registration_completed_at,application_expires_at').eq('id',data.user.id).maybeSingle();profile=direct.data;profileError=direct.error;if(!profile){const rpc=await window.j3m3Supabase.rpc('j3m3_get_my_profile');if(!rpc.error){profile=Array.isArray(rpc.data)?rpc.data[0]:rpc.data;profileError=null;}else profileError=rpc.error;}if(!profile){await window.j3m3Supabase.auth.signOut();alert('Account profile could not be loaded. Run supabase/v3.9-owner-login-fix.sql in Supabase SQL Editor, wait for the schema refresh, then try again. Details: '+(profileError?.message||'Profile row missing'));return;}if(profile.application_expires_at&&new Date(profile.application_expires_at).getTime()<Date.now()&&(!data.user.email_confirmed_at||!profile.registration_completed_at)){await window.j3m3Supabase.auth.signOut();alert('Your 24-hour registration window expired. A 4-hour cooldown applies before registering again.');return;}if(!profile.registration_completed_at){
   const repair=await window.j3m3Supabase.rpc('j3m3_repair_my_profile');
   if(!repair.error){
    const refreshed=await window.j3m3Supabase.from('profiles').select('id,role,full_name,approval_status,requested_role,registration_completed_at,application_expires_at').eq('id',data.user.id).maybeSingle();
    if(refreshed.data)profile=refreshed.data;
   }
   if(!profile.registration_completed_at){await window.j3m3Supabase.auth.signOut();alert('Your registration profile still needs required details. Please contact J3M3 admin if you already completed the form.');return;}
  }if(profile.approval_status==='pending'&&profile.role!=='owner'){await window.j3m3Supabase.auth.signOut();alert('Your application is waiting for J3M3 admin approval. Please wait until it is accepted.');return;}if(profile.role==='owner'&&!['admin','developer','customer'].includes(chosenRole)){await window.j3m3Supabase.auth.signOut();alert('This owner account can sign in as Customer, Admin, or Developer for testing.');return;}if(profile.role!=='owner'&&profile.role!==chosenRole){await window.j3m3Supabase.auth.signOut();alert('The selected role does not match your approved account role.');return;}sessionStorage.setItem('j3m3_demo_role',profile.role==='owner'?chosenRole:profile.role);sessionStorage.setItem('j3m3_demo_email',email);sessionStorage.setItem('j3m3_user_id',data.user.id);sessionStorage.setItem('j3m3_admin_nickname',data.user.user_metadata?.admin_nickname||'J3M3 Admin');await uploadPendingProfilePhoto(data.user.id);location.href=chosenRole==='admin'?'admin.html':chosenRole==='developer'?'developer.html':'index.html';return;}
  alert('Supabase client is unavailable. Check your internet connection and Supabase setup.');});}

 if(signupForm){
  const first=document.getElementById('signup-step-1'),second=document.getElementById('signup-step-2');
  document.getElementById('signup-next').addEventListener('click',()=>{
   let email=document.getElementById('signup-email').value.trim(),password=document.getElementById('signup-password').value,role=document.getElementById('signup-role').value;
   if(!email||password.length<8||!role){alert('Enter a valid email, password (at least 8 characters), and select an account role.');return;}
   first.hidden=true;second.hidden=false;
  });
  document.getElementById('signup-back').addEventListener('click',()=>{second.hidden=true;first.hidden=false;});
  signupForm.addEventListener('submit',async e=>{
   e.preventDefault();
   let email=document.getElementById('signup-email').value.trim().toLowerCase(),
       password=document.getElementById('signup-password').value,
       role=document.getElementById('signup-role').value,
       adminNickname=document.getElementById('signup-admin-nickname')?.value.trim()||'',
       fullName=document.getElementById('signup-name').value.trim(),
       facebookName=document.getElementById('signup-facebook').value.trim(),
       contact=document.getElementById('signup-contact').value.trim(),
       address=document.getElementById('signup-address').value.trim(),
       gender=document.getElementById('signup-gender').value;
   if(!fullName){alert('Please enter your full name.');return;}
   if(!facebookName){alert('Please enter your Facebook name.');return;}
   if(!gender){alert('Gender / identity is required. Please select an option.');return;}
   if(role==='admin'&&!adminNickname){alert('Please enter the Admin nickname that customers will see in chat replies.');return;}
   if(!window.j3m3Supabase){alert('Supabase is not available.');return;}
   let avatar='';
   try{avatar=await prepareProfilePhoto(photoInput?.files?.[0]);}catch(err){alert(err.message);return;}

   if(j3m3OAuthUser){
    if(!email){alert('Your social provider did not return an email address. Enable email permission and try again.');return;}
    const {error:metaError}=await window.j3m3Supabase.auth.updateUser({data:{full_name:fullName,facebook_name:facebookName,admin_nickname:adminNickname,contact_number:contact,address,gender,requested_role:role}});
    if(metaError){alert('Could not update your social account details: '+metaError.message);return;}
    const {error:completeError}=await window.j3m3Supabase.rpc('j3m3_complete_registration',{
     p_full_name:fullName,p_facebook_name:facebookName,p_contact_number:contact,p_address:address,p_gender:gender,p_requested_role:role,p_admin_nickname:adminNickname
    });
    if(completeError){alert('Could not complete registration. Run the Version 3.7 Supabase migration. Details: '+completeError.message);return;}
    if(avatar)localStorage.setItem('j3m3_pending_profile_photo',avatar);
    await uploadPendingProfilePhoto(j3m3OAuthUser.id);
    await window.j3m3Supabase.auth.signOut();
    j3m3OAuthUser=null;
    alert('Registration details submitted. Your application is now waiting for J3M3 admin approval.');
    location.href='login.html';
    return;
   }

   if(password.length<8){alert('Use a password with at least 8 characters.');return;}
   const {data,error}=await window.j3m3Supabase.auth.signUp({
    email,password,
    options:{emailRedirectTo:window.location.origin+'/login.html',data:{full_name:fullName,facebook_name:facebookName,admin_nickname:adminNickname,contact_number:contact,address,gender,requested_role:role}}
   });
   if(error){alert('Registration failed: '+error.message);return;}
   if(avatar)localStorage.setItem('j3m3_pending_profile_photo',avatar);
   else localStorage.removeItem('j3m3_pending_profile_photo');
   alert('Registration received. Confirm the email sent to '+email+' within 24 hours. After confirmation, your customer/admin/developer application must be accepted by J3M3 admin before the account can be used. If the link expires, a 4-hour registration cooldown applies.');
   signupForm.reset();
   if(photoPreview)photoPreview.innerHTML='';
   second.hidden=true;first.hidden=false;
   document.getElementById('login-email').value=email;
   document.getElementById('login-role').value=role;
  });
 }

}

// Version 2.6: admin portal menu and single-page workspace navigation.
function toggleAdminMenu(force){
 const sidebar=document.getElementById('admin-sidebar'),toggle=document.getElementById('admin-menu-toggle'),shade=document.getElementById('admin-sidebar-shade');
 if(!sidebar)return;const open=typeof force==='boolean'?force:!sidebar.classList.contains('is-open');
 sidebar.classList.toggle('is-open',open);if(toggle)toggle.setAttribute('aria-expanded',String(open));if(shade)shade.classList.toggle('is-visible',open);
}
function showAdminPage(page){
 const allowed=['home','analytics','accounts','custompc','conversations','orders','cart','inventory','categories','store'];if(!allowed.includes(page))page='home';
 document.querySelectorAll('[data-admin-view]').forEach(view=>{view.hidden=view.dataset.adminView!==page;});
 document.querySelectorAll('.admin-nav-item').forEach(button=>button.classList.toggle('active',button.dataset.page===page));
 document.body.dataset.adminPage=page;toggleAdminMenu(false);
 if(page==='home'){const dash=document.getElementById('admin-home-page');if(dash)dash.hidden=false;}
 if(page==='conversations')clearAdminMessageNotification();if(page==='analytics')refreshAdminInsights();if(page==='categories')renderCategoryManager();if(page==='accounts')renderUsers();if(page==='custompc')renderCustomPcApplications();if(page==='conversations')renderAdminChats();if(page==='orders')renderAdminOrders();if(page==='cart')renderCartActivity();if(page==='inventory')renderAdmin();if(page==='store')renderStoreProfile();
 window.scrollTo({top:0,behavior:'smooth'});
}
function refreshAdminSummary(){
 const set=(id,value)=>{const el=document.getElementById(id);if(el)el.textContent=value;};
 set('dashboard-orders',readStore('j3m3_orders',[]).length);set('dashboard-chats',new Set(chatHistory().map(m=>m.customer).filter(Boolean)).size);set('dashboard-cart',readStore('j3m3_cart_activity',[]).length);
 set('total-products',products.length);set('total-categories',new Set(products.map(p=>p.category)).size);set('total-users',getUsers().length);set('total-users-page',getUsers().length);refreshAdminInsights();
}


async function openCustomerAccount(){
 const dlg=document.getElementById('customer-account-dialog');if(!dlg)return;if(activeRole()!=='customer'){alert('Please sign in as Customer to view your account.');location.href='login.html?role=customer';return;}
 dlg.showModal();const status=document.getElementById('account-profile-status');status.textContent='Loading account information…';
 const {data:{user},error:userError}=await window.j3m3Supabase.auth.getUser();if(userError||!user){status.textContent='Could not load your signed-in account. Please sign in again.';return;}
 const {data,error}=await window.j3m3Supabase.from('profiles').select('full_name,facebook_name,contact_number,address,avatar_url,last_profile_edit_at').eq('id',user.id).maybeSingle();
 if(error||!data){status.textContent='Could not load account profile: '+(error?.message||'Profile not found');return;}
 document.getElementById('account-email-display').value=user.email||'';document.getElementById('account-role-display').value=activeRole()||'customer';document.getElementById('account-full-name').value=data.full_name||'';document.getElementById('account-facebook-name').value=data.facebook_name||'';document.getElementById('account-contact').value=data.contact_number||'';document.getElementById('account-address').value=data.address||'';
 const preview=document.getElementById('account-avatar-preview');preview.innerHTML=data.avatar_url?`<img src="${safe(data.avatar_url)}" alt="Profile picture">`:'';
 const next=data.last_profile_edit_at?new Date(new Date(data.last_profile_edit_at).getTime()+14*86400000):null;const locked=next&&next>Date.now();const hint=document.getElementById('account-edit-cooldown');hint.textContent=locked?'You can edit your account again on '+next.toLocaleString()+'.':'You may update your profile now. After saving, the next edit will be available in 14 days.';
 document.getElementById('account-save-button').disabled=!!locked;status.textContent='Signed in as '+user.email;
}
function closeCustomerAccount(){document.getElementById('customer-account-dialog')?.close();}
async function customerLogout(){if(window.j3m3Supabase)await window.j3m3Supabase.auth.signOut();['j3m3_demo_role','j3m3_demo_email','j3m3_user_id'].forEach(k=>sessionStorage.removeItem(k));location.href='index.html';}
function initCustomerAccount(){
 const login=document.getElementById('customer-login-link'),view=document.getElementById('view-account-button');if(activeRole()==='customer'){if(login)login.hidden=true;if(view)view.hidden=false;}
 const form=document.getElementById('customer-account-form');if(!form)return;const file=document.getElementById('account-avatar'),preview=document.getElementById('account-avatar-preview');
 file?.addEventListener('change',async()=>{const f=file.files?.[0];if(!f)return;try{const data=await prepareProfilePhoto(f);preview.innerHTML=`<img src="${data}" alt="New profile picture preview">`;}catch(e){file.value='';alert(e.message);}});
 form.addEventListener('submit',async e=>{e.preventDefault();const btn=document.getElementById('account-save-button');btn.disabled=true;try{let avatarUrl=null;const f=file.files?.[0];if(f){const data=await prepareProfilePhoto(f),blob=await(await fetch(data)).blob(),{data:{user}}=await window.j3m3Supabase.auth.getUser();const path=`${user.id}/profile-${Date.now()}.jpg`;const up=await window.j3m3Supabase.storage.from('profile-photos').upload(path,blob,{contentType:'image/jpeg',upsert:true});if(up.error)throw up.error;avatarUrl=window.j3m3Supabase.storage.from('profile-photos').getPublicUrl(path).data.publicUrl;}
 const {data,error}=await window.j3m3Supabase.rpc('j3m3_update_my_profile',{p_full_name:document.getElementById('account-full-name').value.trim(),p_facebook_name:document.getElementById('account-facebook-name').value.trim(),p_contact_number:document.getElementById('account-contact').value.trim(),p_address:document.getElementById('account-address').value.trim(),p_avatar_url:avatarUrl});if(error)throw error;alert('Account information updated. You can edit it again after the 14-day cooldown.');file.value='';await openCustomerAccount();}catch(err){alert('Could not update account: '+(err.message||err));btn.disabled=false;}});
}


async function renderCustomPcApplications(){
 const body=document.getElementById('admin-custom-pc-applications');if(!body)return;
 if(!window.j3m3Supabase){body.innerHTML='<tr><td colspan="7">Supabase connection required.</td></tr>';return;}
 const {data,error}=await window.j3m3Supabase.rpc('j3m3_admin_list_custom_pc_applications');
 if(error){body.innerHTML=`<tr><td colspan="7">${safe(error.message)} — run the v3.8 Supabase migration.</td></tr>`;return;}
 body.innerHTML=(data||[]).length?(data||[]).map(a=>{const parts=Array.isArray(a.components)?a.components:[];const partHtml=parts.map(p=>`<li>${safe(p.name)} × ${Number(p.quantity)} — stock ${Number(p.stock_available)}</li>`).join('');return `<tr><td>${safe(a.customer_name)}<br><small>${safe(a.customer_email)}</small></td><td>${safe(a.order_type)}</td><td><ul class="custom-pc-components">${partHtml}</ul></td><td>₱${money(a.estimated_total)}</td><td>${safe(a.status)}</td><td><textarea id="custom-pc-suggestion-${Number(a.id)}" rows="2" placeholder="Suggest compatible parts or changes">${safe(a.admin_suggestion||'')}</textarea></td><td><button type="button" class="cta" onclick="reviewCustomPcApplication(${Number(a.id)},'approved')">Approve</button> <button type="button" class="secondary-button" onclick="reviewCustomPcApplication(${Number(a.id)},'suggested')">Suggest</button> <button type="button" class="danger-button" onclick="reviewCustomPcApplication(${Number(a.id)},'rejected')">Reject</button></td></tr>`;}).join(''):'<tr><td colspan="7">No custom PC applications yet.</td></tr>';
}
async function reviewCustomPcApplication(id,decision){const suggestion=document.getElementById('custom-pc-suggestion-'+id)?.value||'';if(decision==='suggested'&&!suggestion.trim())return alert('Enter a build suggestion first.');if(!confirm('Confirm '+decision+' for this custom PC application?'))return;const {error}=await window.j3m3Supabase.rpc('j3m3_review_custom_pc_application',{p_application_id:id,p_decision:decision,p_suggestion:suggestion});if(error){alert('Could not update application: '+error.message);return;}await renderCustomPcApplications();}

const requiredRole = document.body.dataset.requiredRole;
if (requiredRole) requirePortalRole(requiredRole);
initLoginPage();
initCustomerAccount();
window.addEventListener('storage',e=>{if(['j3m3_orders','j3m3_chat_messages','j3m3_cart_activity','j3m3_store_info'].includes(e.key)){renderAdminOrders();renderCartActivity();renderAdminChats();renderCustomerOrders();renderChatHistory();refreshAdminSummary();const a=document.getElementById('pickup-address');if(a)a.textContent=storeInfo().address;}});
syncCustomerHeader();if(window.j3m3Supabase){window.j3m3Supabase.auth.getUser().then(async({data:{user}})=>{if(user){const {data:profile}=await window.j3m3Supabase.from('profiles').select('role').eq('id',user.id).maybeSingle();if(profile){sessionStorage.setItem('j3m3_demo_email',user.email||'');sessionStorage.setItem('j3m3_user_id',user.id);if(!sessionStorage.getItem('j3m3_demo_role'))sessionStorage.setItem('j3m3_demo_role',profile.role==='owner'?'customer':profile.role);syncCustomerHeader();}}else syncCustomerHeader();});window.j3m3Supabase.auth.onAuthStateChange(()=>setTimeout(syncCustomerHeader,0));}renderPaymentChoices();loadPaymentSettings();updateDeliveryChoices();initPickupDateLimits();initAdminNickname();updateResponsivePageSizeIfNeeded();renderNewArrivals();renderProducts();loadSupabaseProducts();renderAdmin();renderUsers();renderAdminOrders();renderCartActivity();renderCategoryManager();trackPageView();renderAdminChats();renderCustomerOrders();updateCart();refreshDevHealth();refreshOrderDeadlines();refreshAdminSummary();
if(document.getElementById('maintenance-toggle')){let on=localStorage.getItem('j3m3_demo_maintenance')==='true';document.getElementById('maintenance-toggle').textContent=on?'Disable maintenance mode':'Enable maintenance mode';document.getElementById('maintenance-state').textContent=on?'Enabled (local demo flag only)':'Currently disabled';}


// J3M3 v3.4 inventory, serial tracking, and custom PC builder.
async function editProduct(id){
 const p=products.find(x=>Number(x.id)===Number(id));if(!p)return;
 const name=prompt('Product name:',p.name);if(name===null)return;
 const price=prompt('Price (PHP):',String(p.price));if(price===null)return;
 const quantity=prompt('Stock quantity:',String(p.quantity));if(quantity===null)return;
 const category=prompt('Category:',p.category);if(category===null)return;
 const description=prompt('Description:',p.description||'');if(description===null)return;
 if(!name.trim()||!Number.isFinite(Number(price))||Number(price)<0||!Number.isInteger(Number(quantity))||Number(quantity)<0||!category.trim()){alert('Please enter valid product details and a whole-number stock quantity.');return;}
 const old={...p};const quantityDelta=Number(quantity)-Number(p.quantity||0);if(quantityDelta<0){for(let n=0;n<Math.abs(quantityDelta);n++)await consumeAvailableSerial(id);}Object.assign(p,{name:name.trim(),price:Number(price),quantity:Number(quantity),category:category.trim(),description:description.trim(),stock:Number(quantity)>0?'In Stock':'Out of Stock'});
 try{await save();renderAdmin();renderProducts();renderNewArrivals();renderCategoryFilters();alert('Product updated.');}catch(e){Object.assign(p,old);alert('Could not save product changes. Check your connection and admin permissions.');}
}

async function serialRows(productId){
 if(!window.j3m3Supabase)return readStore('j3m3_serials_'+productId,[]);
 const {data,error}=await window.j3m3Supabase.from('product_serial_numbers').select('id,product_id,serial_number,status').eq('product_id',Number(productId)).eq('status','available').order('serial_number');
 if(error){
  console.error('Supabase serial-number query failed:',error);
  const message=error.code==='42P01'||error.code==='PGRST205'
   ?'The serial-number table is missing. Run supabase/v3.7-registration-and-serials.sql in Supabase SQL Editor.'
   :'Supabase rejected the serial-number request: '+error.message+' Check the v3.7 migration and staff permissions.';
  alert(message);return null;
 }
 return data||[];
}

function isAdminForSerials(){return ['admin','owner','developer'].includes(activeRole());}
async function openSerialManager(){
 if(!isAdminForSerials()){alert('Admin access only.');return;}
 const dlg=document.getElementById('serial-manager-dialog');const sel=document.getElementById('serial-product-select');
 sel.innerHTML=products.filter(p=>Number(p.quantity)>0).map(p=>`<option value="${Number(p.id)}">${safe(p.name)} (${Number(p.quantity)} stock)</option>`).join('');if(!sel.options.length){alert('No products currently have stock. Increase inventory first.');return;}
 dlg.showModal();await loadProductSerials();
}
async function loadProductSerials(){
 if(!isAdminForSerials())return;
 const id=Number(document.getElementById('serial-product-select')?.value);if(!id)return;
 const rows=await serialRows(id);if(rows===null){const list=document.getElementById('serial-manager-list');if(list)list.textContent='Serial-number data is unavailable. Apply the Version 3.7 SQL migration.';return;}const p=products.find(x=>Number(x.id)===id);
 const list=document.getElementById('serial-manager-list');if(!list)return;
 list.innerHTML=`<p>Available serials: <b>${rows.length}</b> / Stock: <b>${Number(p?.quantity||0)}</b></p>`+(rows.length?`<div class="serial-list">${rows.map(r=>`<div>${safe(r.serial_number)} <button type="button" onclick="removeProductSerial(${Number(r.id)},${id})">Remove</button></div>`).join('')}</div>`:'<p>No available serial numbers recorded.</p>');
}
async function viewProductSerials(id){
 if(!isAdminForSerials()){alert('Admin access only.');return;}
 await openSerialManager();document.getElementById('serial-product-select').value=String(id);await loadProductSerials();
}
async function addProductSerial(){
 if(!isAdminForSerials())return;
 const id=Number(document.getElementById('serial-product-select').value),field=document.getElementById('serial-number-input'),serial=field.value.trim();if(!serial)return alert('Enter a serial number.');
 const rows=await serialRows(id);if(rows===null)return;const p=products.find(x=>Number(x.id)===id);
 if(rows.length>=Number(p?.quantity||0)){alert('Available serial numbers cannot exceed the stock quantity. Increase stock first.');return;}
 if(window.j3m3Supabase){const {error}=await window.j3m3Supabase.from('product_serial_numbers').insert({product_id:id,serial_number:serial,status:'available'});if(error){alert('Could not add serial number: '+error.message);return;}}
 else {const key='j3m3_serials_'+id,local=readStore(key,[]);if(local.some(x=>x.serial_number.toLowerCase()===serial.toLowerCase()))return alert('That serial number already exists.');local.push({id:Date.now(),product_id:id,serial_number:serial,status:'available'});writeStore(key,local);}
 field.value='';await loadProductSerials();
}
async function removeProductSerial(serialId,productId){
 if(!isAdminForSerials())return;
 if(!confirm('Remove this available serial number?'))return;
 if(window.j3m3Supabase){const {error}=await window.j3m3Supabase.from('product_serial_numbers').delete().eq('id',serialId);if(error)return alert('Could not remove serial number: '+error.message);}
 else writeStore('j3m3_serials_'+productId,readStore('j3m3_serials_'+productId,[]).filter(x=>Number(x.id)!==Number(serialId)));
 await loadProductSerials();
}
async function consumeAvailableSerial(productId){
 const rows=await serialRows(productId);if(!rows||!rows.length)return;
 const row=rows[0];
 if(window.j3m3Supabase){const {error}=await window.j3m3Supabase.from('product_serial_numbers').update({status:'sold'}).eq('id',row.id);if(error){console.error('Serial consume failed:',error);alert('Could not mark serial as sold: '+error.message);return;}}
 else {const key='j3m3_serials_'+productId;writeStore(key,readStore(key,[]).filter(x=>Number(x.id)!==Number(row.id)));}
}
const customBuildSlots=[
 {key:'cpu',label:'Processor',terms:['Processors']},
 {key:'motherboard',label:'Motherboard',terms:['Motherboards']},
 {key:'memory',label:'Memory / RAM',terms:['Memory','RAM']},
 {key:'gpu',label:'Graphics Card',terms:['Graphics Cards']},
 {key:'storage',label:'Storage',terms:['Storage','SSD','Hard Drives']},
 {key:'psu',label:'Power Supply',terms:['Power Supplies','PSU']},
 {key:'case',label:'PC Case',terms:['Cases']},
 {key:'cooler',label:'CPU Cooler',terms:['CPU Coolers','Coolers']},
 {key:'monitor',label:'Monitor (optional)',terms:['Monitors']},
 {key:'keyboard',label:'Keyboard (optional)',terms:['Keyboards','Keyboard']},
 {key:'mouse',label:'Mouse (optional)',terms:['Mice','Mouse']}
];
function customBuildProducts(slot){const keys=slot.terms.map(x=>x.toLowerCase());return products.filter(p=>p.quantity>0&&keys.some(k=>String(p.category||'').toLowerCase().includes(k)||String(p.name||'').toLowerCase().includes(k)));}
function renderCustomBuild(){
 const root=document.getElementById('custom-build-options');if(!root)return;
 root.innerHTML=customBuildSlots.map(slot=>{const opts=customBuildProducts(slot);return `<div class="build-part"><label><span>${safe(slot.label)}</span><select data-build-slot="${slot.key}" onchange="updateCustomBuildTotal()"><option value="">Choose ${safe(slot.label)}</option>${opts.map(p=>`<option value="${Number(p.id)}">${safe(p.name)}${slot.key==='motherboard'&&motherboardSocketLabel(p)?' · '+motherboardSocketLabel(p):''} — ₱${money(p.price)} (${Number(p.quantity)} available)</option>`).join('')}</select></label><label>Qty <input type="number" min="1" value="1" data-build-qty="${slot.key}" onchange="updateCustomBuildTotal()" aria-label="${safe(slot.label)} quantity"></label></div>`;}).join('');
 updateCustomBuildTotal();
}
function selectedBuildParts(){return customBuildSlots.map(slot=>{const id=Number(document.querySelector(`[data-build-slot="${slot.key}"]`)?.value||0),p=products.find(p=>Number(p.id)===id&&p.quantity>0),qty=Math.max(1,Number(document.querySelector(`[data-build-qty="${slot.key}"]`)?.value||1));return p?{...p,buildQty:qty,stockEnough:qty<=Number(p.quantity)}:null;}).filter(Boolean);}
function updateCustomBuildTotal(){
 const chosen=selectedBuildParts(),total=chosen.reduce((sum,p)=>sum+Number(p.price||0)*Number(p.buildQty||1),0),lines=document.getElementById('custom-build-lines'),amount=document.getElementById('custom-build-total');
 if(lines)lines.innerHTML=chosen.length?chosen.map(p=>`<div class="build-summary-line"><span>${safe(p.name)} × ${p.buildQty}${p.stockEnough?'':' · exceeds stock'}</span><b>₱${money(p.price*p.buildQty)}</b></div>`).join(''):'Choose parts to start your build.';
 if(amount)amount.textContent='₱'+money(total);
 const preview=document.getElementById('custom-build-preview'),caseId=Number(document.querySelector('[data-build-slot="case"]')?.value||0),casePart=chosen.find(p=>Number(p.id)===caseId);
 if(preview){preview.innerHTML=casePart?.image?`<img src="${safe(casePart.image)}" alt="Selected PC case preview"><span>Appearance preview based on selected PC case</span>`:`<div class="build-preview-placeholder">Choose a PC case to preview the appearance of your build.</div>`;}
 const note=document.getElementById('custom-build-package-note'),packageType=document.getElementById('custom-build-order-type')?.value||'System Unit';
 if(note)note.textContent=packageType==='Complete Set'?'Complete Set requested. Store will confirm included peripherals and final price.':'System Unit Only selected.';

}
async function addCustomBuildToCart(){
 const chosen=selectedBuildParts();if(!chosen.length)return alert('Choose at least one available part.');
 const insufficient=chosen.filter(p=>!p.stockEnough);if(insufficient.length){alert('Requested quantity exceeds current stock for: '+insufficient.map(p=>p.name+' (available '+p.quantity+')').join(', '));return;}
 const orderType=document.getElementById('custom-build-order-type')?.value||'System Unit';
 if(!window.j3m3Supabase){alert('Please connect to your customer account before submitting a custom PC application.');return;}
 const {data:{user}}=await window.j3m3Supabase.auth.getUser();if(!user){location.href='login.html?role=customer';return;}
 const components=chosen.map(p=>({product_id:Number(p.id),name:p.name,category:p.category,unit_price:Number(p.price),quantity:Number(p.buildQty),stock_available:Number(p.quantity),line_total:Number(p.price)*Number(p.buildQty)}));
 const total=components.reduce((s,p)=>s+p.line_total,0);
 const {data,error}=await window.j3m3Supabase.rpc('j3m3_submit_custom_pc_application',{p_order_type:orderType,p_components:components,p_estimated_total:total});
 if(error){alert('Could not submit your custom PC application: '+error.message+' Make sure the v3.8 Supabase migration has been run.');return;}
 alert('Custom PC application #'+data+' submitted. The admin will review component quantities and stock, then approve, reject, or suggest changes.');
}
document.addEventListener('DOMContentLoaded',()=>{renderCustomBuild();if(!isAdminForSerials()){const serialDialog=document.getElementById('serial-manager-dialog');if(serialDialog)serialDialog.remove();}});

// v3.10 live admin inbox notifications
// v4.0 initializes the Realtime inbox once after role/session setup.


/* ================= J3M3 VERSION 4.0 ================= */
const J3M3_V40=true;
function auditActor(){return sessionStorage.getItem('j3m3_admin_nickname')||sessionStorage.getItem('j3m3_demo_email')||activeEmail()||'Website visitor';}
function recordAuditLog(action,details=''){
 const entry={time:new Date().toISOString(),actor:auditActor(),action:String(action),details:String(details)};
 const rows=readStore('j3m3_audit_logs',[]);rows.unshift(entry);writeStore('j3m3_audit_logs',rows.slice(0,5000));
 if(window.j3m3Supabase&&['admin','owner','developer'].includes(activeRole()))window.j3m3Supabase.from('audit_logs').insert({actor:entry.actor,action:entry.action,details:entry.details}).then(({error})=>{if(error)console.warn('Audit log sync:',error.message);});
 renderAuditLogs();
}
async function loadAuditLogs(){
 let rows=readStore('j3m3_audit_logs',[]);
 if(window.j3m3Supabase&&['admin','owner','developer'].includes(activeRole())){const {data,error}=await window.j3m3Supabase.from('audit_logs').select('*').order('created_at',{ascending:false}).limit(500);if(!error&&data?.length)rows=data.map(x=>({time:x.created_at,actor:x.actor,action:x.action,details:x.details}));}
 renderAuditLogs(rows);
}
function renderAuditLogs(rows=readStore('j3m3_audit_logs',[])){
 const body=document.getElementById('admin-audit-rows');if(!body)return;
 body.innerHTML=rows.slice(0,100).map(x=>`<tr><td>${safe(new Date(x.time).toLocaleString())}</td><td>${safe(x.actor||'')}</td><td>${safe(x.action||'')}</td><td>${safe(x.details||'')}</td></tr>`).join('')||'<tr><td colspan="4">No audit records yet.</td></tr>';
}
async function downloadAuditLogsExcel(){
 let rows=readStore('j3m3_audit_logs',[]);
 if(window.j3m3Supabase){const {data,error}=await window.j3m3Supabase.from('audit_logs').select('*').order('created_at',{ascending:false}).limit(5000);if(!error&&data)rows=data.map(x=>({time:x.created_at,actor:x.actor,action:x.action,details:x.details}));}
 const output=rows.map(x=>({'Date & Time':new Date(x.time).toLocaleString(),'Actor':x.actor||'','Action':x.action||'','Details':x.details||''}));
 if(window.XLSX){const ws=XLSX.utils.json_to_sheet(output);const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,ws,'Audit Logs');XLSX.writeFile(wb,'J3M3-Audit-Logs.xlsx');}
 else {const csv=[['Date & Time','Actor','Action','Details'],...output.map(x=>Object.values(x))].map(r=>r.map(v=>'"'+String(v??'').replace(/"/g,'""')+'"').join(',')).join('\r\n');const a=document.createElement('a'),u=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}));a.href=u;a.download='J3M3-Audit-Logs.csv';a.click();URL.revokeObjectURL(u);}
 recordAuditLog('Exported audit logs',`${output.length} records downloaded`);
}
let adminConversationsCache=[];
async function getAdminConversationRows(){
 if(!window.j3m3Supabase)return [];
 const sb=window.j3m3Supabase;
 const [convRes,accountRes]=await Promise.all([sb.from('conversations').select('*').order('updated_at',{ascending:false}),sb.rpc('j3m3_admin_list_accounts')]);
 if(convRes.error)throw convRes.error;
 const accounts=new Map((accountRes.data||[]).map(a=>[a.id,a.email||a.full_name||a.id]));
 const convs=convRes.data||[];const ids=convs.map(c=>c.id);
 if(!ids.length)return [];
 const {data:messages,error}=await sb.from('messages').select('*').in('conversation_id',ids).order('created_at',{ascending:false});if(error)throw error;
 const latest=new Map();for(const m of messages||[])if(!latest.has(m.conversation_id))latest.set(m.conversation_id,m);
 return convs.map(c=>({id:c.id,customer:c.customer_id?(accounts.get(c.customer_id)||c.customer_id):(c.guest_reference||'Guest'),guest_reference:c.guest_reference,customer_id:c.customer_id,last:latest.get(c.id),updated_at:c.updated_at||c.created_at}));
}
renderAdminChats = async function(){
 const el=document.getElementById('admin-chat-rows');if(!el)return;
 const select=document.getElementById('reply-customer'),thread=document.getElementById('admin-chat-thread');
 const previous=select?.value;
 try{
  if(window.j3m3Supabase){adminConversationsCache=await getAdminConversationRows();}
  else {const old=chatHistory();const grouped=new Map();for(const m of old){const k=m.customer;if(!grouped.has(k))grouped.set(k,[]);grouped.get(k).push(m);}adminConversationsCache=[...grouped.entries()].map(([customer,ms])=>({id:customer,customer,last:{body:ms[ms.length-1]?.text||'',sender_role:ms[ms.length-1]?.from,created_at:ms[ms.length-1]?.time},updated_at:ms[ms.length-1]?.time}));}
  if(select){select.innerHTML='<option value="">Choose a customer</option>'+adminConversationsCache.map(c=>`<option value="${safe(c.id)}">${safe(c.customer)}${c.guest_reference?' · Guest inquiry':''}</option>`).join('');if(adminConversationsCache.some(c=>c.id===previous))select.value=previous;else if(adminConversationsCache.length)select.value=adminConversationsCache[0].id;}
  el.innerHTML=adminConversationsCache.map(c=>`<tr><td>${safe(c.customer)}</td><td>${safe(c.last?.body||'(No message text)')}</td><td>${safe(new Date(c.updated_at).toLocaleString())}</td><td><button type="button" class="secondary-button" onclick="openAdminConversation('${safe(c.id)}')">Open chat</button></td></tr>`).join('')||'<tr><td colspan="4">No customer conversations yet.</td></tr>';
  await loadAdminConversationThread(select?.value||'');
 }catch(err){console.warn('Admin conversation load:',err.message);el.innerHTML=`<tr><td colspan="4">Could not load conversations: ${safe(err.message)}</td></tr>`;}
 loadAuditLogs();
};
async function openAdminConversation(id){const select=document.getElementById('reply-customer');if(select)select.value=id;await loadAdminConversationThread(id);}
async function loadAdminConversationThread(id){
 const thread=document.getElementById('admin-chat-thread');if(!thread)return;if(!id){thread.textContent='Select a customer to open the conversation.';return;}
 try{
  let msgs=[];
  if(window.j3m3Supabase&&adminConversationsCache.some(c=>c.id===id)){const {data,error}=await window.j3m3Supabase.from('messages').select('*').eq('conversation_id',id).order('created_at',{ascending:true});if(error)throw error;msgs=(data||[]).map(m=>({from:m.sender_role==='admin'?'admin':m.sender_role==='bot'?'bot':'customer',senderName:m.sender_role==='admin'?(m.sender_name||'J3M3 Admin'):'',text:m.body,time:new Date(m.created_at).toLocaleString(),file:m.attachment_url||''}));}
  else msgs=chatHistory().filter(m=>m.customer===id);
  thread.innerHTML=msgs.map(m=>`<div class="chat-msg ${m.from==='customer'?'user-msg':m.from==='admin'?'admin-msg':'bot-msg'}"><small>${safe(m.from==='admin'?(m.senderName||'J3M3 Admin'):m.from==='bot'?'J3M3 Assistant':'Customer')} · ${safe(m.time)}</small><br>${safe(m.text||'(attachment)')}${m.file?`<br><a href="${safe(m.file)}" target="_blank" rel="noopener">Open attachment</a>`:''}</div>`).join('')||'No messages yet.';thread.scrollTop=thread.scrollHeight;
 }catch(err){thread.textContent='Could not load this conversation: '+err.message;}
}
sendAdminReply = async function(){
 const id=document.getElementById('reply-customer')?.value,input=document.getElementById('admin-chat-reply');if(!id||!input?.value.trim())return alert('Select a customer and enter your reply.');
 const textValue=input.value.trim(),nickname=sessionStorage.getItem('j3m3_admin_nickname')||'J3M3 Admin';
 if(window.j3m3Supabase&&adminConversationsCache.some(c=>c.id===id)){
  const {data:{user}}=await window.j3m3Supabase.auth.getUser();if(!user)return alert('Admin session expired. Please sign in again.');
  const {error}=await window.j3m3Supabase.from('messages').insert({conversation_id:id,sender_id:user.id,sender_role:'admin',body:textValue});if(error)return alert('Could not send reply: '+error.message);
  const conv=adminConversationsCache.find(c=>c.id===id);const target=conv?.customer||id;
  const local=chatHistory();local.push({customer:target,from:'admin',senderName:nickname,text:textValue,time:new Date().toLocaleString()});writeStore('j3m3_chat_messages',local.slice(-500));
 }else{const rows=chatHistory();rows.push({customer:id,reference:id,from:'admin',senderName:nickname,text:textValue,time:new Date().toLocaleString()});writeStore('j3m3_chat_messages',rows.slice(-500));}
 input.value='';recordAuditLog('Admin replied to customer',`Conversation ${id}`);await renderAdminChats();
};
async function loadCustomerChatFromSupabase(){
 if(!window.j3m3Supabase)return;
 const {data:{user}}=await window.j3m3Supabase.auth.getUser();let msgs=[];
 if(user){const {data:convs,error}=await window.j3m3Supabase.from('conversations').select('id').eq('customer_id',user.id).order('created_at',{ascending:false}).limit(1);if(error||!convs?.length)return;const result=await window.j3m3Supabase.from('messages').select('*').eq('conversation_id',convs[0].id).order('created_at',{ascending:true});if(result.error)return;msgs=result.data||[];}
 else {const token=getGuestChatToken();const {data,error}=await window.j3m3Supabase.rpc('j3m3_guest_read_messages',{p_guest_reference:activeEmail(),p_guest_token:token});if(error){console.warn('Guest chat reply sync:',error.message);return;}msgs=data||[];}
 const current=chatHistory().filter(m=>m.customer!==activeEmail());
 const mapped=(msgs||[]).map(m=>({customer:activeEmail(),from:m.sender_role==='admin'?'admin':m.sender_role==='bot'?'bot':'customer',senderName:m.sender_role==='admin'?'J3M3 Admin':'',text:m.body,time:new Date(m.created_at).toLocaleString(),dbMessageId:m.id,file:m.attachment_url||''}));
 writeStore('j3m3_chat_messages',[...current,...mapped].slice(-500));originalRenderChatHistory();
}
const originalRenderChatHistory=renderChatHistory;
renderChatHistory=function(){originalRenderChatHistory();if(activeRole()==='customer'||!activeRole())loadCustomerChatFromSupabase().catch(e=>console.warn('Customer chat sync:',e.message));};
function startCustomerChatRealtime(){if(!window.j3m3Supabase||window.j3m3CustomerChatChannel)return;if(activeRole()==='customer'){window.j3m3CustomerChatChannel=window.j3m3Supabase.channel('j3m3-customer-chat-v40').on('postgres_changes',{event:'INSERT',schema:'public',table:'messages'},()=>loadCustomerChatFromSupabase()).subscribe();}else if(!activeRole()&&!window.j3m3GuestChatPoll){window.j3m3GuestChatPoll=setInterval(()=>loadCustomerChatFromSupabase(),5000);}}
startAdminMessageNotifications = function(){
 if(!window.j3m3Supabase||!['admin','owner','developer'].includes(activeRole())||window.j3m3AdminChatChannel)return;
 const badge=document.getElementById('admin-message-notification');
 window.j3m3AdminChatChannel=window.j3m3Supabase.channel('j3m3-admin-inbox-v40').on('postgres_changes',{event:'INSERT',schema:'public',table:'messages'},payload=>{
  if(!['customer','guest'].includes(payload.new?.sender_role))return;
  recordAuditLog('Customer message received',`Message ${payload.new?.id||''}`);
  if(badge){badge.hidden=false;badge.textContent=String((Number(badge.textContent)||0)+1);}
  const toast=document.getElementById('admin-message-toast');if(toast){toast.textContent='New customer message received.';toast.hidden=false;setTimeout(()=>toast.hidden=true,6000);}
  renderAdminChats();if('Notification'in window&&Notification.permission==='granted')new Notification('J3M3: New customer message',{body:'A customer sent a message to the store page.'});
 }).subscribe();
};
// Product platform and RAM classification helpers
function updateProductClassificationVisibility(){const cat=(document.getElementById('product-category-custom')?.value||document.getElementById('product-category')?.value||'').toLowerCase(),platform=document.getElementById('product-platform')?.closest('label'),memory=document.getElementById('product-memory-type')?.closest('label');const isBoard=cat.includes('motherboard'),isRam=cat.includes('memory')||cat.includes('ram');const p=document.getElementById('product-platform'),r=document.getElementById('product-memory-type');if(p){p.disabled=!isBoard;p.required=isBoard;}if(r){r.disabled=!isRam;r.required=isRam;}}
document.getElementById('product-category')?.addEventListener('change',updateProductClassificationVisibility);document.getElementById('product-category-custom')?.addEventListener('input',updateProductClassificationVisibility);document.addEventListener('DOMContentLoaded',updateProductClassificationVisibility);
// Keep motherboard and RAM choices compatible with selected platform/type.
customBuildProducts = function(slot){
 const keys=(slot.terms||[]).map(x=>x.toLowerCase());let list=products.filter(p=>p.quantity>0&&keys.some(k=>String(p.category||'').toLowerCase().includes(k)||String(p.name||'').toLowerCase().includes(k)));
 if(slot.key==='motherboard'){const cpu=document.querySelector('[data-build-slot="cpu"]')?.value;const selectedCpu=products.find(p=>String(p.id)===String(cpu));const cpuSocket=selectedCpu?.socket||selectedCpu?.platform;if(cpuSocket)list=list.filter(p=>!p.platform||p.platform===cpuSocket||p.platform==='Other');}
 if(slot.key==='memory'){const boardId=document.querySelector('[data-build-slot="motherboard"]')?.value;const board=products.find(p=>String(p.id)===String(boardId));if(board?.memoryType)list=list.filter(p=>!p.memoryType||p.memoryType===board.memoryType);}
 if(slot.key==='cooler'){const cpu=document.querySelector('[data-build-slot="cpu"]')?.value;const cp=products.find(p=>String(p.id)===String(cpu));if(cp?.platform)list=list.filter(p=>!p.coolerCompatibility||p.coolerCompatibility.toLowerCase().includes(cp.platform.toLowerCase())||p.coolerCompatibility==='Universal');}
 return list;
};
renderCustomBuild = function(){const root=document.getElementById('custom-build-options');if(!root)return;root.innerHTML=customBuildSlots.map(slot=>{const opts=customBuildProducts(slot);return `<div class="build-part"><label><span>${safe(slot.label)}</span><select data-build-slot="${slot.key}" onchange="refreshCompatibleBuildOptions();updateCustomBuildTotal()"><option value="">Choose ${safe(slot.label)}</option>${opts.map(p=>`<option value="${Number(p.id)}">${safe(p.name)}${slot.key==='motherboard'&&motherboardSocketLabel(p)?' · '+motherboardSocketLabel(p):''} — ₱${money(p.price)} (${Number(p.quantity)} available)</option>`).join('')}</select></label><label>Qty <input type="number" min="1" value="1" data-build-qty="${slot.key}" onchange="updateCustomBuildTotal()" aria-label="${safe(slot.label)} quantity"></label></div>`;}).join('');updateCustomBuildTotal();};
// Audit trail for high-value store actions
const _oldSetOrderStatus=setOrderStatus;setOrderStatus=async function(id,status){await _oldSetOrderStatus(id,status);recordAuditLog('Order status changed',`${id} → ${status}`);};
const _oldChangeCategory=changeProductCategory;changeProductCategory=async function(id,cat){await _oldChangeCategory(id,cat);recordAuditLog('Product category changed',`Product ${id} → ${cat}`);};
const _oldAdjustStock=adjustStock;adjustStock=async function(id,delta){await _oldAdjustStock(id,delta);const p=products.find(x=>Number(x.id)===Number(id));recordAuditLog('Inventory stock adjusted',`${p?.name||id}: ${delta>0?'+':''}${delta}`);};
const _oldDeleteProduct=deleteProduct;deleteProduct=async function(id){const p=products.find(x=>Number(x.id)===Number(id));await _oldDeleteProduct(id);recordAuditLog('Product deleted',`${p?.name||id}`);};

// Backfill compatibility metadata for the bundled starter catalog.
for(const p of products){
 const id=Number(p.id);
 if(id>=8&&id<=19)p.platform='Intel';
 if(id>=20&&id<=27){p.platform='AM4';p.memoryType='DDR4';}
 if(id>=28&&id<=31){p.platform='AM5';p.memoryType='DDR5';}
 if(id>=8&&id<=14)p.memoryType='DDR4';
 if(id>=15&&id<=18)p.memoryType='DDR5';
 if(id===19)p.memoryType='DDR4';
 if(id>=32&&id<=39){p.platform='Intel';p.socket='LGA1700';}
 if(id>=40&&id<=44){p.platform='AMD';p.socket='AM4';}
 if(id>=45&&id<=47){p.platform='AMD';p.socket='AM5';}
 if(id>=54&&id<=56)p.memoryType='DDR4';
 if(id>=57&&id<=58)p.memoryType='DDR5';
}
function refreshCompatibleBuildOptions(){
 const root=document.getElementById('custom-build-options');if(!root)return;
 for(const slot of customBuildSlots){
  const select=root.querySelector(`[data-build-slot="${slot.key}"]`);if(!select)continue;
  const selected=select.value,options=customBuildProducts(slot);
  select.innerHTML=`<option value="">Choose ${safe(slot.label)}</option>`+options.map(p=>`<option value="${Number(p.id)}">${safe(p.name)}${slot.key==='motherboard'&&motherboardSocketLabel(p)?' · '+motherboardSocketLabel(p):''} — ₱${money(p.price)} (${Number(p.quantity)} available)</option>`).join('');
  if(options.some(p=>String(p.id)===selected))select.value=selected;
 }
}
// Keep conversation last-activity timestamp in sync for every incoming message.
function getGuestChatToken(){let token=localStorage.getItem('j3m3_guest_chat_token');if(!token){token=window.crypto?.randomUUID?crypto.randomUUID():Array.from({length:4},()=>Math.random().toString(36).slice(2)).join('-');localStorage.setItem('j3m3_guest_chat_token',token);}return token;}
persistCustomerMessage = async function(text,fileData='',fileName=''){
 if(!window.j3m3Supabase)return;
 const {data:{user}}=await window.j3m3Supabase.auth.getUser();
 const guestRef=activeEmail()||('GUEST-'+Date.now());
 let query=window.j3m3Supabase.from('conversations').select('id').order('created_at',{ascending:false}).limit(1);
 query=user?query.eq('customer_id',user.id):query.eq('guest_reference',guestRef);
 let {data:conv,error}=await query.maybeSingle();if(error)throw error;
 if(!conv){const payload=user?{customer_id:user.id}:{guest_reference:guestRef,guest_name:'Website guest',guest_access_token:getGuestChatToken()};const created=await window.j3m3Supabase.from('conversations').insert(payload).select('id').single();if(created.error)throw created.error;conv=created.data;}
 const {error:messageError}=await window.j3m3Supabase.from('messages').insert({conversation_id:conv.id,sender_id:user?.id||null,sender_role:user?'customer':'guest',body:text||('Attachment: '+fileName),attachment_url:null});
 if(messageError)throw messageError;
};

// Ensure chat/admin data loads after portal role and Supabase auth have initialized.
setTimeout(()=>{if(document.getElementById('admin-chat-rows')){renderAdminChats();startAdminMessageNotifications();}if(document.getElementById('chat-messages')){loadCustomerChatFromSupabase();startCustomerChatRealtime();}},900);

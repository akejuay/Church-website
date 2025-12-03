document.getElementById('overall').innerHTML = `
   <!-- BACKGROUND VIDEO -->
    <video src="./gallery/202813-918944372_small.mp4" class="absolute top-0 left-0 w-full h-screen object-cover -z-10 mb-64" muted autoplay loop playsinline></video>

    
    <!-- NAVIGATION BAR -->

    <nav class="flex justify-between items-center px-5 py-2 relative z-10">
        <div class="flex lg:flex-col flex-row items-center lg:gap-0 gap-2">
            <img src="./gallery/rccg-for-web.png" alt="" class="lg:h-20 h-12 mb-1">
            <h1 class="lg:text-[10px] text-[8px] text-white">RCCG PHILADELPHIA AREA</h1>
        </div>
        <div class="lg:flex hidden gap-10 text-black">
           <a href="" class="text-sm hover:text-amber-400">HOME</a>
           <a href="#aboutus" class="text-sm hover:text-amber-400">ABOUT US</a>
           <a href="" class="text-sm hover:text-amber-400">SERMONS</a>
           <div>
                <button href="" class="text-sm hover:text-amber-400 relative" id="dropdownbtn">MINISTRIES &blacktriangledown;</button>
                <ul class="absolute hidden mt-2 bg-[#F0F2F4] text-black rounded-lg shadow-lg w-40 text-sm py-2" id="dropdown">
                    <li><a href="" class="block px-4 py-2 hover:text-amber-400">ADULTS</a></li>
                    <li><a href="" class="block px-4 py-2 hover:text-amber-400">YOUTH</a></li>
                    <li><a href="" class="block px-4 py-2 hover:text-amber-400">TEENAGERS</a></li>
                    <li><a href="" class="block px-4 py-2 hover:text-amber-400">CHILDREN</a></li>
                </ul>
           </div>
           <a href="" class="text-sm hover:text-gray-400">EVENTS</a>
           <a href="#onlinegiving">
              <button class="text-sm hover:text-amber-400">ONLINE GIVING</button>
           </a>
        </div>
        <div class="lg:block hidden">
            <a href="#contactus">
                <button class="text-sm bg-blue-500 hover:text-black text-white rounded-lg  px-8 py-2 font-[500]">CONTACT US</button>
            </a>
        </div>
    </nav>


    <!-- WELCOME SECTION -->
     <header class="lg:px-10 px-5" data-aos="fade-right">
         <div class="flex flex-col justify-center items-center h-screen text-black">
            <h1 class="lg:text-2xl text-lg font-[700] lg:mb-8 mb-2">WELCOME TO</h1>
            <h1 class="lg:text-5xl text-3xl text-center font-bold mb-10 lg:mb-24"><span class="text-blue-500">RCCG</span> PHILADELPHIA AREA</h1>
            <div class="flex gap-10 lg:mb-10 mb-12">
                <button class="text-sm lg:px-8 px-2 hover:bg-blue-500 lg:bg-transparent bg-blue-500 rounded-full lg:rounded-md lg:py-2 py-1 flex items-center gap-2">
                    <i class="fa-solid fa-circle-play lg:text-2xl text-xl lg:text-black text-white"></i>
                    <h1 class="lg:text-black text-white lg:text-base text-sm" id="watchlive">WATCH LIVE SERMON</h1>
                </button>
            </div>
         </div>
     </header>


     <div class="bg-amber-400 text-black lg:-mt-[7.2rem] -mt-[4.5rem] py-5 mb-16 flex justify-center items-center flex-col">
        <h1 class="mb-2 lg:mb-10 lg:text-lg text-sm font-bold">SUNDAY SERVICE STARTS IN:</h1>
            <div class="flex items-center gap-4 lg:text-base text-base  font-semibold">
                <p> <span id="day"></span></p>
                <p> <span id="hour"></span></p>
                <p> <span id="minute"></span></p>
                <p> <span id="second"></span></p>
            </div>
     </div>

     <!-- CARD SECTION -->
    <section>
        
        <div class="text-black relative mb-36 mt-24 max-w-7xl mx-auto">
            <h1 class="mb-4 text-blue-500 lg:text-5xl text-2xl font-bold text-center py-2 lg:px-8 px-4" data-aos="fade-right">We are a city set on a hill.</h1>
            <p class="text-center lg:text-base text-sm lg:mx-64 mx-1 mb-16" data-aos="fade-right">Welcome to RCCG Philadephia Area a place of refuge, worship and growth.
            Here, lives are transformed, families are strengthened and believers are equipped to shine
            God's light through the power of the Holy Spirit.
            </p>
            <div class="grid md:grid-cols-2 lg:grid-cols-3 grid-cols-1 lg:gap-7 gap-5 lg:px-16 px-2 items-center" data-aos="fade-right">
                <div class="bg-blue-500 text-white lg:px-8 px-4 lg:py-12 py-8 lg:h-[28rem] rounded-2xl flex justify-center flex-col items-center shadow-2xl card">
                    <div>
                        <img src="./gallery/Icon.png" alt="" class="bg-white px-2 py-2 rounded-full mb-5">
                    </div>
                    <h1 class="lg:text-2xl text-xl font-bold mb-8">ABOUT US</h1>
                    <p class="lg:mb-11 mb-8 lg:text-base text-sm text-center lg:leading-7 leading-5">The church was founded in 2013 as a branch of the Redeemed Church of God. Read
                        more about us and also learn more about our vison, mission and how we affect the community around us...
                    </p>
                    <div>
                        <button class="hover:text-black px-4 py-2 text-white lg:text-base text-sm">
                            <a href="#aboutus">LEARN MORE &rightarrow;</a>
                        </button>
                    </div>
                </div>

                <div class="bg-amber-400 text-white lg:px-8 px-4 lg:py-12 py-8 lg:h-[28rem] rounded-2xl flex justify-center flex-col items-center shadow-2xl card" id="onlinegiving">
                    <div>
                        <img src="./gallery/Icon(6).png" alt="" class="bg-white px-2 py-2 rounded-full mb-5">
                    </div>
                    <h1 class="lg:text-2xl text-black text-xl font-bold lg:mb-4 mb-8">ONLINE GIVING</h1>
                    <p class="mb-11 text-center text-black lg:text-base text-sm lg:leading-7 leading-5">Your generosity fuels the mission of God’s kingdom.  
                    Support the ministry by giving your tithe, offering, or special
                    donation securely online....</p>
                    <div class="flex justify-center">
                        <button class="lg:text-base text-sm px-4 py-2 text-white hover:text-black" id="onlinegiving">LEARN MORE &rightarrow;</button>
                    </div>
                </div>

                <div class="bg-blue-500 lg:px-8 px-4 lg:py-12 py-8 lg:h-[28rem] flex justify-center rounded-2xl flex-col items-center shadow-2xl text-white card">
                    <div>
                        <img src="./gallery/fa--connectdevelop.svg" alt="" class="bg-white px-2 py-2 rounded-full mb-5 h-10">
                    </div>
                    <h1 class="lg:text-2xl text-xl font-bold mb-8">GET INVOLVED</h1>
                    <p class="lg:mb-11 mb-8 lg:text-base text-sm text-center lg:leading-7 leading-5">No matter where you are in life and in your journey with God, you are welcome
                        and we would love to see you...</p>
                    <div class="flex justify-center">
                          <button class="px-4 py-2 text-white hover:text-black lg:text-base text-sm" id="plan-visit">PLAN YOUR VISIT &rightarrow;</button>
                    </div>
                </div>
            </div>
        </div>
     </section>




     
    <section class="bg-blue-500">
        <div class="mt-44 lg:px-12 px-4 flex lg:h-[480px] justify-between max-w-6xl mx-auto">
            <div class="relative md:block hidden w-3/12 -mt-20" data-aos="fade-right">
                <div class="absolute top-28 right-32 w-64 shadow-lg h-96 bg-amber-400 rounded-2xl"></div>
                <div class="absolute top-4 left-4 w-64 shadow-lg h-96 bg-blue-500 rounded-2xl"></div>
            </div>
            <div class="lg:w-[70%] w-full">
                <div class="flex items-center justify-center -mt-4 md:-mt-4 lg:-mt-6">
                    <h1 class="bg-amber-400 lg:mb-16 mb-6 text-black rounded-lg lg:text-2xl text-lg font-bold text-center lg:py-2 py-1 lg:px-8 px-2" data-aos="fade-right">WELCOME TO RCCG PHILADELPHIA AREA</h1>
                </div>
                <p class="text-white lg:text-base text-sm lg:mb-6 mb-3 lg:text-start text-center" data-aos="fade-right">On behalf of the General Overseer, The Redeemed Christian Church of God (RCCG),
                Pastor E. A. Adeboye, I welcome you in the name of our Lord Jesus Christ to the website of RCCG,
                Philadephia Area, Lagos. My prayer is that you would be divinely visited as you visit our site in
                Jesus name.
                </p>
                <p class="text-white lg:text-base text-sm text-center lg:mb-6 mb-3 lg:text-start" data-aos="fade-right">
                We would be highly honoured to have you worship with us if and when you are in Lagos.
                As we work to spread God's kingdom across Lagos, Nigeria, and the whole world, I can tell
                you that the Lord has a position for you in our midst if you are persuaded then He would like
                you to join us permanently. The word of God says in Matt. 9:37 about the fewness of labourers
                in spite of the vastness of the harvest is still as true now as it was then.
                </p>
                <p class="text-white lg:text-base text-sm lg:text-start text-center mb-5 lg:mb-8" data-aos="fade-right">
                I invite you to join us at Philadephia Area as we lift up the name of Jesus Chrst. God bless you.
                </p>
                <p class="text-lg lg:mb-0 pb-5 lg:text-start text-center font-extrabold text-white" data-aos="fade-right">Shalom.</p>
            </div>
        </div>
     </section>


    <section>
        <div class="bg-[url(./gallery/Background.png)] bg-center bg-cover h-[30rem] flex flex-col justify-end items-baseline relative" id="aboutus">
        <div class="absolute inset-0 bg-black opacity-75"></div>
            <div class=" py-5 lg:px-8 px-2 w-full relative" data-aos="fade-right">
                <h1 class="lg:text-4xl text-2xl font-bold text-white mb-3">About Us</h1>
                <div class="flex text-white items-center gap-2 lg:text-base text-sm">
                    <p>Home</p>
                    <p>|</p>
                    <button>About Us</button>
                </div>
            </div>
        </div>
        <div class="flex lg:flex-row flex-col lg:gap-16 gap-8 lg:px-8 px-4 items-center py-32" data-aos="fade-right">
            <div class="lg:w-1/2">
                <h1 class="lg:text-3xl text-xl lg:mb-8 mb-4 font-bold">Welcome to <span class="text-blue-500">RCCG PHILADELPHIA AREA</span>, a church where God's love transforms lives.</h1>
                <p class="lg:text-base text-sm">The Church was founded in 2013 as a branch of the Redeemed Christian Church of God. It's now a zonal headquarter under LP 38.</p>
            </div>
            <div class="lg:w-1/2">
                <div class="mb-20 text-gray-800">
                    <h1 class="lg:text-2xl text-lg font-bold text-black mb-2">OUR VISION</h1>
                    <p class="lg:text-base text-sm">1. To make Heaven.</p>
                    <p class="lg:text-base text-sm">2. To take as many people with us.</p>
                    <p class="lg:text-base text-sm">3. To have a member of RCCG in every family of all nations.</p>
                </div>
                <div class="text-gray-800">
                    <h1 class="lg:text-2xl text-xl font-bold text-black mb-2">OUR MISSION</h1>
                    <p class="lg:text-base text-sm">1. Holiness will be our lifestyle.</p>
                    <p class="lg:text-base text-sm">2. We will plant churches within five minutes walking distance in every city and town 
                    of developing countries and within five minutes driving distance in every city and town
                    of developed countries.</p>
                    <p class="lg:text-base text-sm">3. We will pursue these objectives until every nation in the world is reached for the Lord Jesus Christ.</p>
                </div>
            </div>
        </div>
        <div class="lg:px-8 bg-amber-400 px-4 lg:py-16 py-8">
            <h1 class="lg:text-3xl text-2xl font-bold lg:mb-12 mb-6 lg:text-start text-center" data-aos="fade-right">Our Core Value</h1>
            <div class="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 md:grid-cols-2i lg:gap-10 gap-5">
                <div class="bg-white px-6 py-16 rounded-2xl shadow-2xl" data-aos="fade-right">
                    <h1 class="lg:text-2xl text-xl lg:text-start text-center mb-2 font-semibold" data-aos="fade-right">* Godliness</h1>
                    <p class="font-medium text-sm lg:text-base lg:text-start text-center" data-aos="fade-right">Our Godliness statement: We are ambassadors of Christ. We love, live and
                        lead like Him at all times.
                    </p>
                </div>
                <div class="bg-white px-6 py-16 rounded-2xl shadow-2xl" data-aos="fade-right">
                    <h1 class="lg:text-2xl text-xl mb-2 font-semibold lg:text-start text-center" data-aos="fade-right">* Hospitality</h1>
                    <p class="text-gray-600 font-medium lg:text-base text-sm lg:text-start text-center" data-aos="fade-right">We extend God's love to all; Following up of new converts and helping to create
                        a strong and effective community relationship with God.
                    </p>
                </div>
                <div class="bg-white px-6 py-16 rounded-2xl shadow-2xl" data-aos="fade-right">
                    <h1 class="lg:text-2xl text-xl mb-2 font-semibold lg:text-start text-center" data-aos="fade-right">* Evangelism</h1>
                    <p class="text-gray-600 font-medium text-sm lg:text-base lg:text-start text-center" data-aos="fade-right">We engage in the Great commisson; preaching the Gospel around us.
                    </p>
                </div>
                <div class="bg-white px-6 py-16 rounded-2xl shadow-2xl" data-aos="fade-right">
                    <h1 class="lg:text-2xl text-xl mb-2 font-semibold lg:text-start text-center" data-aos="fade-right">* Integrity</h1>
                    <p class="text-gray-600 font-medium text-sm lg:text-base lg:text-start text-center" data-aos="fade-right">We are committed to unwavering honesty and transparency through the power of the
                        Holy Spirit.
                    </p>
                </div>
                <div class="bg-white px-6 py-16 rounded-2xl shadow-2xl" data-aos="fade-right">
                    <h1 class="lg:text-2xl lg:text-start text-center text-xl mb-2 font-semibold" data-aos="fade-right">* Quality Worship</h1>
                    <p class="text-gray-600 font-medium text-sm lg:text-base lg:text-start text-center" data-aos="fade-right">The art of worship is particularly an intergral part of our meeting
                        and premised on the scriptural command to truly worship God in spirit and in truth.
                    </p>
                </div>
            </div>
        </div>
     </section>


     <section class="lg:py-12 py-6 lg:px-16 px-4">
        <h1 class="lg:text-4xl text-2xl uppercase tracking-[0.3rem] text-black py-12 lg:py-24 text-center font-bold" data-aos="fade-right">Meet Our Pastor</h1>
        <div class="flex lg:flex-row flex-col lg:gap-8 gap-4 items-center">
            <div class="lg:w-2/5 w-auto" data-aos="fade-right">
                <img src="./gallery/img1.jpeg" alt="" class="rounded-2xl shadow-2xl">
            </div>
            <div class="lg:w-3/5 w-full text-black leading-10" data-aos="fade-right">
                <p class="lg:text-lg text-sm lg:text-start text-center">We are honored to be under the spiritual leadership of Pastor Seye Ajibulu, a devoted servant of God
                with a calling to preach the Gospel and nurture God’s people. Pastor Seye Ajibulu has been faithfully
                serving in ministry for over 7 years, bringing encouragement, guidance, and the uncompromising truth of
                God’s Word to the church.

                With a heart filled with compassion and a vision for kingdom growth, Pastor Seye Ajibulu believes in 
                equipping believers to live purposeful Christian lives. His ministry is centered on prayer, teaching, 
                discipleship, and empowering families to reflect Christ in their homes and communities.

                Pastor Seye Ajibulu is also a strong believer in community outreach, ensuring that the love of Christ 
                is not only preached within the church walls but also demonstrated through acts of service, charity, 
                and compassion. His leadership has been a source of inspiration, drawing many to Christ and strengthening
                the faith of countless others.

                At Philadelphia Area, Pastor Seye Ajibulu continues to lead with humility, integrity, and unwavering 
                faith in God’s promises. Together with his family and the church leadership, he is committed to building 
                a Christ-centered community where everyone feels loved, valued, and encouraged to grow in their walk with 
                the Lord.

                📖 “And I will give you pastors according to mine heart, which shall feed you with knowledge and 
                understanding.” – Jeremiah 3:15
                </p>
            </div>
        </div>
     </section>
     

     <section>
    <!-- Slider -->
        <div class="swiper mySwiper py-20">
            <h1 class="text-4xl text-center py-16 font-bold">Church Gallery</h1>
            <div class="swiper-wrapper lg:h-[30rem]">
      
                <!-- Images -->
                <div class="swiper-slide lg:h-full lg:w-full h-72 w-64">
                    <img src="./gallery/img2.jpeg" class="w-full h-full object-cover rounded-2xl" />
                </div>
                <div class="swiper-slide lg:h-full lg:w-full h-72 w-64">
                    <img src="./gallery/img3.jpeg" class="w-full h-full object-cover rounded-2xl" />
                </div>
                <div class="swiper-slide lg:h-full lg:w-full h-72 w-64">
                    <img src="./gallery/img4.jpeg" class="w-full h-full object-cover rounded-2xl" />
                </div>
                <div class="swiper-slide lg:h-full lg:w-full h-72 w-64">
                    <img src="./gallery/img5.jpeg" class="w-full h-full object-cover rounded-2xl" />
                </div>
                <div class="swiper-slide lg:h-full lg:w-full h-72 w-64">
                    <img src="./gallery/img6.jpeg" class="w-full h-full object-cover rounded-2xl" />
                </div>
                <div class="swiper-slide lg:h-full lg:w-full h-72 w-64">
                    <img src="./gallery/img7.jpeg" class="w-full h-full object-cover rounded-2xl" />
                </div>
                <div class="swiper-slide lg:h-full lg:w-full h-72 w-64">
                    <img src="./gallery/img8.jpeg" class="w-full h-full object-cover rounded-2xl" />
                </div>
                <div class="swiper-slide lg:h-full lg:w-full h-72 w-64">
                    <img src="./gallery/img9.jpeg" class="w-full h-full object-cover rounded-2xl" />
                </div>
            </div>

            <!-- Arrows -->
            <div class="swiper-button-next !text-black lg:block hidden"></div>
            <div class="swiper-button-prev !text-black lg:block hidden"></div>

            <!-- Dots -->
            <div class="swiper-pagination"></div>
        </div>


     </section>

    
    
     <section id="contactus">
        <div class="bg-[url(./gallery/6liebVeAfrY.png)] bg-cover bg-center h-96 flex justify-center items-start lg:px-12 px-4 flex-col text-white">
            <p class="lg:text-lg text-sm text-blue-300 lg:mb-6 mb-4" data-aos="fade-right">CONTACT</p>
            <h1 class="lg:text-4xl text-2xl font-bold mb-2" data-aos="fade-right">GET IN TOUCH WITH</h1>
            <h1 class="lg:text-4xl text-2xl font-bold" data-aos="fade-right">OUR CHURCH</h1>
        </div>
        <div class="bg-blue-500 text-white py-16 lg:px-16 px-4 flex flex-col lg:flex-row items-center gap-10">
            <form class="lg:w-1/2 w-full" data-aos="fade-right">
                <h2 class="font-semibold mb-2 lg:text-2xl text-xl">CONTACT FORM:</h2>
                <p class="mb-8">We would love to hear from you.</p>
                <div class="flex lg:flex-row flex-col justify-between">
                    <div class="flex flex-col lg:w-[49%] w-full">
                        <label for="name" class="mb-2">Full Name:</label>
                        <input type="text" class="py-3 text-sm font-extralight px-2 text-black outline-blue-800 w-full mb-4" placeholder="John Doe">
                    </div>
                    <div class="flex flex-col lg:w-[49%] w-full">
                        <label for="email" class="mb-2">Email:</label>
                        <input type="email" class="py-3 text-sm font-extralight px-2 text-black outline-blue-800 w-full mb-4" placeholder="johndoe@email.com">
                    </div>
                </div>
                <label for="email" class="mb-4">Address:</label>
                <input type="text" class="py-3 text-sm font-extralight px-2 text-black outline-blue-800 w-full mb-4" placeholder="Address....">
                <div class="flex flex-col mb-5">
                    <label for="message" class="mb-2">Prayer Request:</label>
                    <textarea name="message" class="py-2 text-sm font-extralight px-2 text-black outline-blue-800 w-full" rows="10"  placeholder="Prayer....."></textarea>
                </div>
                <div class="flex justify-center items-center">
                    <button class="bg-blue-500 text-white py-2 px-8 hover:text-black rounded-lg">SEND MESSAGE</button>
                </div>
            </form>


            <div class="lg:w-1/2 w-full" data-aos="fade-right">
                <img src="./gallery/worship.jpg" alt="" class="rounded-2xl lg:mb-10 mb-6">
                <h1 class="lg:text-4xl text-2xl font-bold mb-5">RCCG Philadephia Area</h1>
                <div class="flex lg:flex-row flex-col lg:gap-8 gap-4 lg:mb-0 mb-3">
                    <div class="lg:w-1/2 w-full">
                        <h2 class="lg:tracking-[0.3rem] tracking-[0.1rem] lg:mb-3 mb-1 font-bold text-lg">ADDRESS:</h2>
                        <h1 class="text-base text-gray-300">5, Aderibigbe Shokunbi Street, off Ogunlana Street, Egbeda, Lagos, Nigeria.</h1>
                    </div>
                    <div class="lg:w-1/2 w-full">
                        <h2 class="lg:tracking-[0.3rem] tracking-[0.1rem] lg:mb-3 mb-1 font-bold text-lg">SERVICE TIMES:</h2>
                        <p class="text-base text-gray-300">Sundays 8:30am</p>
                        <p class="text-base text-gray-300">Tuesday 6:30pm</p>
                        <p class="text-base text-gray-300">Thursday 6:30pm</p>
                    </div>
                </div>
                <a href="https://maps.app.goo.gl/VwwN9geNgSiKLre96" class="text-xl underline underline-offset-2 decoration-white font-bold">Get Directions</a>
            </div>
        </div>
     </section>


     <section class="max-w-4xl mx-auto my-16 px-4">
  <h2 class="text-3xl font-bold text-center mb-10">Frequently Asked Questions</h2>
  
  <div class="space-y-4">
    <!-- Q1 -->
    <div class="border rounded-lg overflow-hidden" data-aos="fade-right">
      <button class="faq-question w-full flex justify-between items-center p-4 text-left font-semibold">
        <span>What time are your services?</span>
        <span class="faq-icon">+</span>
      </button>
      <div class="faq-answer hidden p-4 bg-gray-50 text-gray-700">
        Our main Sunday worship service begins at 8:00 AM with sunday school. We also hold midweek Bible Study on Tuesdays and Thursdays at 6:00 PM and last Friday for vigils by 10:00 PM.
      </div>
    </div>

    <!-- Q2 -->
    <div class="border rounded-lg overflow-hidden" data-aos="fade-right">
      <button class="faq-question w-full flex justify-between items-center p-4 text-left font-semibold">
        <span>Where are you located?</span>
        <span class="faq-icon">+</span>
      </button>
      <div class="faq-answer hidden p-4 bg-gray-50 text-gray-700">
        We are located at 5, Aderibigbe Shokunbi Street, off Ogunlana Street, Egbeda, Lagos, Nigeria. You can find directions on our Contact page or through Google Maps.
      </div>
    </div>

    <!-- Q3 -->
    <div class="border rounded-lg overflow-hidden" data-aos="fade-right">
      <button class="faq-question w-full flex justify-between items-center p-4 text-left font-semibold">
        <span>Do you stream services online?</span>
        <span class="faq-icon">+</span>
      </button>
      <div class="faq-answer hidden p-4 bg-gray-50 text-gray-700">
        Yes! You can watch our services live on YouTube, Facebook, and right here on our website.
      </div>
    </div>

    <!-- Q4 -->
    <div class="border rounded-lg overflow-hidden" data-aos="fade-right">
      <button class="faq-question w-full flex justify-between items-center p-4 text-left font-semibold">
        <span>What should I expect on my first visit?</span>
        <span class="faq-icon">+</span>
      </button>
      <div class="faq-answer hidden p-4 bg-gray-50 text-gray-700">
        Expect a warm welcome, powerful worship, and practical teaching of God’s Word. Our ushers will gladly assist you with seating and information.
      </div>
    </div>

    <!-- Q5 -->
    <div class="border rounded-lg overflow-hidden" data-aos="fade-right">
      <button class="faq-question w-full flex justify-between items-center p-4 text-left font-semibold">
        <span>Do you have programs for children and youth?</span>
        <span class="faq-icon">+</span>
      </button>
      <div class="faq-answer hidden p-4 bg-gray-50 text-gray-700">
        Absolutely! We have a vibrant Children’s Church, Teens Fellowship, and Youth Ministry with programs tailored for their spiritual growth.
      </div>
    </div>

    <!-- Q6 -->
    <div class="border rounded-lg overflow-hidden" data-aos="fade-right">
      <button class="faq-question w-full flex justify-between items-center p-4 text-left font-semibold">
        <span>Do I have to be a member to attend?</span>
        <span class="faq-icon">+</span>
      </button>
      <div class="faq-answer hidden p-4 bg-gray-50 text-gray-700">
        Not at all. You are welcome just as you are! We believe church is a place for everyone.
      </div>
    </div>

    <!-- Q7 -->
    <div class="border rounded-lg overflow-hidden" data-aos="fade-right">
      <button class="faq-question w-full flex justify-between items-center p-4 text-left font-semibold">
        <span>How can I get involved?</span>
        <span class="faq-icon">+</span>
      </button>
      <div class="faq-answer hidden p-4 bg-gray-50 text-gray-700">
        You can join a small group, volunteer in one of our ministries, or attend our house fellowships to learn more about serving.
      </div>
    </div>

    <!-- Q8 -->
    <div class="border rounded-lg overflow-hidden" data-aos="fade-right">
      <button class="faq-question w-full flex justify-between items-center p-4 text-left font-semibold">
        <span>What should I wear to church?</span>
        <span class="faq-icon">+</span>
      </button>
      <div class="faq-answer hidden p-4 bg-gray-50 text-gray-700">
        We don’t have a strict dress code. Come as you are — some people dress formally, others casually. You’ll fit right in.
      </div>
    </div>
  </div>
</section>



     <footer class="bg-black text-white py-10 px-8">
        <div class="flex items-center gap-2 container py-10">
            <img src="./gallery/rccg-for-web.png" alt="" class="lg:h-20 h-12 mb-1">
            <h1 class="lg:text-lg text-sm font-extrabold text-white">RCCG PHILADELPHIA AREA</h1>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3">
    
            <!-- About -->
            <div>
                <h3 class="lg:text-2xl text-lg font-semibold mb-4">About Us</h3>
                <p class="text-gray-300 lg:text-base text-sm">RCCG Philadelphia Area is a place of worship, love, and fellowship.
                Our mission is to spread the Gospel, strengthen families, and serve our community with the love of Christ.
                </p>
            </div>

            <!-- Quick Links -->
            <div>
                <h3 class="lg:text-2xl text-lg font-semibold mb-4">Quick Links</h3>
                <ul class="space-y-2 text-gray-300 text-sm lg:text-base">
                    <li><a href="#" class="hover:text-yellow-400">Home</a></li>
                    <li><a href="#" class="hover:text-yellow-400">About</a></li>
                    <li><a href="#" class="hover:text-yellow-400">Sermons</a></li>
                    <li><a href="#" class="hover:text-yellow-400">Events</a></li>
                    <li><a href="#" class="hover:text-yellow-400">Contact</a></li>
                </ul>
            </div>

            <!-- Contact Info -->
            <div>
                <h3 class="lg:text-2xl text-lg font-semibold mb-4">Contact Us</h3>
                <p class="text-gray-300 lg:text-base text-sm mb-3">📍 5, Aderibigbe Shokunbi Street, off Ogunlana Street, Egbeda, Lagos, Nigeria.</p>
                <p class="text-gray-300 lg:text-base text-sm mb-3">📞 (123) 456-7890</p>
                <p class="text-gray-300 text-sm lg:text-base mb-3">✉ info@rccgphiladelphia.org</p>
                <div class="flex space-x-4 mt-4">
                    <a href="#" class="hover:text-yellow-400">🌐 Facebook</a>
                    <a href="#" class="hover:text-yellow-400">🌐 YouTube</a>
                    <a href="#" class="hover:text-yellow-400">🌐 Instagram</a>
                </div>
            </div>
        </div>

        <!-- Bottom Bar -->
        <div class="border-t border-gray-700 mt-10 pt-4 text-center text-gray-400 text-base">
            <p class="text-white lg:text-base text-sm">© 2025 RCCG Philadelphia Area. All rights reserved.</p>
        </div>
    </footer>
`

window.scrollTo(0, 0)


const dropDownBtn = document.getElementById("dropdownbtn")
const dropDownMenu = document.getElementById("dropdown")
const body = document.querySelector('body')


dropDownBtn.addEventListener('click', () => {
    dropDownMenu.classList.toggle('hidden')
})


const dayEl = document.getElementById("day")
const secondEl = document.getElementById("second")
const minuteEl = document.getElementById("minute")
const hourEl = document.getElementById("hour")


const countDown = new Date("oct 28, 2025 9:00:00").getTime()


function updateCountdown() {
    const now = new Date().getTime()
    const gap = countDown - now


    const second = 1000;
    const minute = second * 60;
    const hour = minute * 60;
    const day = hour * 24;


    const d = Math.floor(gap / day)
    const h = Math.floor((gap % day) / hour)
    const m = Math.floor((gap % hour) / minute)
    const s = Math.floor((gap % minute) / second)

    dayEl.innerText = `${d} Days`
    hourEl.innerText = `: ${h} hrs`
    minuteEl.innerText = `: ${m} mins`
    secondEl.textContent = `: ${s} sec`
    setTimeout(updateCountdown, 1000)

    if (gap < 0) {
        dayEl.innerText = "";
        secondEl.innerText = ""
        minuteEl.innerText = ""
        hourEl.innerText = "Time for church"
    }
}


updateCountdown()






// const text = document.getElementById('text')
// const newText = [
//     "THE REDEEMED CHRISTIAN CHURCH OF GOD",
//     "RCCG PHILADELPHIA AREA"
// ]

// let textIndex = 0
// let chardex = 0
// let deleting = false
// let speed = 120

// function animateText() {
//     let currentText = newText[textIndex]

//     if (deleting) {
//         text.textContent = currentText.substring(0, chardex - 1)

//         chardex--
//         speed = 80
//     } else {
//         text.textContent = currentText.substring(0, chardex + 1)

//         chardex++
//         speed = 120
//     }

//     if (!deleting && chardex === currentText.length) {
//         deleting = true
//         speed = 1500
//     }

//     else if (deleting && chardex === 0) {
//         deleting = false
//         textIndex = (textIndex + 1) % newText.length
//         speed = 500
//     }

//     setTimeout(animateText, speed)
// }


// animateText()



const watchLive = document.getElementById("watchlive")
const overall = document.getElementById('overall')

watchLive.addEventListener('click', () => {
    return overall.innerHTML = `
  <div>
      <button class="my-5 text-end mx-5 flex">
          <a href="">Go back</a>
      </button>
      <iframe width="100%" height="100%" src="https://www.youtube.com/embed/wj4g3pXDzps?si=aC1-yEHvOdVBxcKR" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen class="h-screen w-full"></iframe>
  </div>
  `
})

const showMore = document.getElementById('showmore')
const cancel = document.getElementById('cancel')


document.getElementById('onlinegiving').addEventListener('click', () => {
    showMore.classList.remove('hidden')
    overall.style.opacity = '0.1'

    document.getElementById('words').innerHTML = `
    <div>
        <h1 class=" text-center text-3xl text-bold mb-20">Church Account Number</h1>
        <div class=" grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-12  mx-8">
            <div class=" text-lg bg-amber-400 text-black py-16 rounded-2xl shadow-2xl px-8">
               <div class=" flex items-center gap-3 mb-5">
                  <p>Account Number:</p>
                  <p>0125034366</p>
               </div>
               <div class=" flex items-center gap-3 mb-5">
                  <p>Account Name:</p>
                  <p>RCCG Philadephia Remittance</p>
               </div>
               <div class=" flex items-center gap-3">
                  <p>Bank Name:</p>
                  <p>WEMA Bank</p>
               </div>
            </div>


            <div class=" text-lg bg-amber-400 text-black py-16 rounded-2xl shadow-2xl px-8">
                <div class=" flex items-center gap-3 mb-5">
                  <p>Account Number:</p>
                  <p>0125026497</p>
               </div>
               <div class=" flex items-center gap-3 mb-5">
                  <p>Account Name:</p>
                  <p>RCCG Philadephia Parish</p>
               </div>
               <div class=" flex items-center gap-3">
                  <p>Bank Name:</p>
                  <p>WEMA Bank</p>
               </div>
            </div>


            <div class=" text-lg bg-amber-400 text-black py-16 rounded-2xl shadow-2xl px-8">
                <div class=" flex items-center gap-3 mb-5">
                  <p>Account Number:</p>
                  <p>0125026514</p>
               </div>
               <div class=" flex items-center gap-3 mb-5">
                  <p>Account Name:</p>
                  <p>RCCG Philadephia LP38</p>
               </div>
               <div class=" flex items-center gap-3">
                  <p>Bank Name:</p>
                  <p>WEMA Bank</p>
               </div>
            </div>
        </div>
    </div>`
})


cancel.addEventListener('click', () => {
    showMore.classList.add('hidden')
    overall.style.opacity = '1'
})


document.getElementById('plan-visit').addEventListener('click', () => {
    overall.innerHTML = `
    <section>
        <h1 class="text-5xl mb-16 font-extrabold text-center bg-amber-400 py-24">5 Steps to Your First Visit</h1>
        <div class=" max-w-5xl mx-auto mb-10">
           <button class=" text-base hover:underline" id="back">Go back</button>
        </div>
        <div class="flex items-center justify-between max-w-5xl mx-auto mb-20">
            <div class="w-1/2">
                <img src="./gallery/step1.jpg" alt="" class="shadow-2xl shadow-black rounded-2xl h-[500px]">
            </div>
            <div class="1/2">
                <h1 class="text-4xl mb-10 font-extrabold">1. PICK A SERVICE TIME.</h1>
                <ol class="list-disc px-4 text-lg mb-16">
                    <li>Sunday at 8:00am with Sunday school.</li>
                    <li>Tuesday at 6:30pm.</li>
                    <li>Thursday at 6:30pm.</li>
                </ol>
                <button class="hover:underline">VIEW ALL SERVICES</button>
            </div>
        </div>

        <div class="flex items-center justify-between max-w-5xl mx-auto">
            <div class="w-1/2">
                <h1 class="text-4xl mb-10 font-extrabold">2. MAP IT.</h1>
                <p>Philadephia Area is located in Egbeda, Lagos</p>
                <a href="https://maps.app.goo.gl/VwwN9geNgSiKLre96" class="text-blue-400 text-xl font-extrabold">5, Aderibigbe Shokunbi Street, off Ogunlana Street, Egbeda, Lagos, Nigeria.</a>
                <button class="hover:underline"></button>
            </div>
            <div class="w-1/2">
                <img src="./gallery/map.png" alt="" class="shadow-2xl shadow-black rounded-2xl h-[500px]">
            </div>
        </div>
    </section>
   `

    window.scrollTo(0, 0)


    document.getElementById('back').addEventListener('click', () => {
        window.history.back
    })
})

var swiper = new Swiper(".mySwiper", {
    slidesPerView: 1.2,
    spaceBetween: 20,
    loop: true,
    centeredSlides: true,
    autoplay: {
        delay: 2500, // 2.5 seconds per slide
        disableOnInteraction: false, // keep autoplay after user swipes
    },
    breakpoints: {
        640: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
        1280: { slidesPerView: 4 },
    },
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
});

const backToTop = document.getElementById('backtotop')

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        backToTop.classList.remove('hidden')
    } else {
        backToTop.classList.add('hidden')
    }
})

backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    })
})





const questions = document.querySelectorAll(".faq-question");

questions.forEach((btn) => {
    btn.addEventListener("click", () => {
        const answer = btn.nextElementSibling;
        const icon = btn.querySelector(".faq-icon");

        // Toggle current answer
        answer.classList.toggle("hidden");
        icon.textContent = answer.classList.contains("hidden") ? "+" : "-";

        // Close other answers
        questions.forEach((otherBtn) => {
            if (otherBtn !== btn) {
                otherBtn.nextElementSibling.classList.add("hidden");
                otherBtn.querySelector(".faq-icon").textContent = "+";
            }
        });
    });
});
'use client';
import Image from "next/image";
import { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
// Импорт необходимых модулей
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export default function Home() {


/*
    useEffect(() => {
      const initSlider = () => {
    const DEFAULT_SPEED = 1;
    const wrapper = document.querySelectorAll<HTMLElement>("#slide");
    wrapper.forEach(wr => {
      wr.innerHTML += wr.innerHTML;

      let speed = DEFAULT_SPEED;
    let position = 0;

    function animate() {
      position -= speed;

      if (Math.abs(position) >= wr.scrollWidth / 0.5) {
        position = 0;
      }
      wr.style.transform = `translateX(${position}px)`;
      requestAnimationFrame(animate);
    }
animate();

    })
}

  initSlider();
}) */

  return (
       <html lang="en">
<head>
  <meta charSet="utf-8"></meta>
  <title> mrnet - категорически новый интернет для бизнеса </title>
  <link href="https://cdnjs.cloudflare.com/ajax/libs/Swiper/4.3.5/css/swiper.min.css" rel="stylesheet"/>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/Swiper/4.3.5/js/swiper.min.js"></script>
</head>

<body>
    <div className="overflow-clip items-center justify-center bg-black font-display">
       <header className="fixed top-0 p-3 pb-1 bg-black whitespace-nowrap flex gap-2 w-full">
        <img src="/logo.svg" className="w-[74px] h-[17px] md:w-[110px] md:h-[30px] lg:w-[187px] lg:h-[42px]"/>
          <a className="m-auto text-[#00E4F0] text-[8px]
          md:text-sm
          lg:text-m
          xl:text-lg">
            + 7 (800) 600-35-38
          </a>
          <ul className="m-auto flex justify-between uppercase text-white gap-4 text-[6px] tracking-wider
           md:text-[8px] md:gap-2 
           lg:text-[10px] lg:gap-6
           xl:gap-10">          
          <li>
            Технология
          </li>
          <li>
            Платформа управления
          </li>
          <li>
          Тест-драйв
          </li>
          <li>
          Наша сеть
          </li>
          <li className="text-[#00E4F0]">
          Оставить заявку
          </li>
          </ul>
        </header>
      <main className=" ml-4 mr-4
      pt-10
      md:pt-12
      lg:pt-16
        min-h-screen items-center justify-between bg-black dark:bg-black sm:items-start">
        <div className="grid grid-cols-3 m-auto">
          <div className="text-white p-3 m-2 col-span-2 bg-gradient-to-tr from-black to-[#FF4C00] border-1 border-[#FF4C00] rounded-sm
          xl:p-4">
          <p className="uppercase mb-2 tracking-wider
          md:text-2xl 
          lg:text-3xl 
          xl:text-5xl"> Беспроводной <br/> интернет для бизнеса </p>
          <p className="mt-2 uppercase text-[12px] md:text-md lg:text-lg"> от <span className="extrabold"> 2 990 </span> рублей* в месяц!
          Установка по любому адресу в РФ! </p>
          <button className="mt-2 font-bold uppercase text-black bg-[#00E4F0] rounded-full
          text-[8px] w-40 h-5
          md:text-[10px] md:w-50 md:h-6
          lg:text-[14px] lg:w-80 lg:h-9
          "> попробовать </button>
          <ul className="p-3 list-disc text-[10px] 
          md:text-sm md:p-5
          lg:text-lg">
            <li>Мультироутер с технологией суммирования нескольких каналов связи в один</li>
            <li>Высокая скорость и отказоустойчивость интернет-соединения</li>
            <li>Единый договор на ПО, оборудование и связь</li>
            <li>Простое подключение за 7 минут</li>
            <li>Моментальная техподдержка 24/7 в Telegram</li>
          </ul>
          <p className="text-[#B0B0B0] text-[8px] md:text-sm lg:text-md"> * Без учета стоимости оборудования, возможен выкуп оборудования или аренда, стоимость будет зависеть от модели мультироутера</p>
          </div>
          
          <img src="/router.png" 
          className="mt-2"/>
          
          
        </div>

        <div className="uppercase text-white p-1 grid grid-cols-3 gap-2">
        <div className="flex flex-col gap-6 justify-between p-2 bg-gradient-to-tr from-black to-[#00E4F0] border-1 border-[#00E4F0] rounded-lg
        md:gap-8 md:p-3
        lg:gap-12 lg:p-6"> 
         <img src="/wifi.svg" className="w-[42px] h-[30px]
         md:w-[46px] md:h-[34px]
         lg:w-[64px] lg:h-[47px]
         xl:w-[83px] xl:h-[61px]"/>
          <p className="text-[10px]
          md:text-[12px]
          lg:text-[16px]
          xl:text-[20px]">
          надежный и быстрый интернет, который не падает
          </p>
        </div>

      <div className="flex flex-col justify-between p-2 bg-gradient-to-tr from-black to-[#00E4F0] border-1 border-[#00E4F0] rounded-lg
      md:gap-8 md:p-3
      lg:gap-12 lg:p-6"> 
         <img src="/chains.svg" className="w-[54px] h-[30px]
         md:w-[65px] md:h-[34px]
         lg:w-[85px] lg:h-[47px]
         xl:w-[108px] xl:h-[61px]"/>
          <p className="text-[10px]
          md:text-[12px]
          lg:text-[16px]
          xl:text-[20px]">
          КОНТРОЛЬ ВСЕЙ СЕТИ ЧЕРЕЗ ГИБКУЮ НАСТРОЙКУ
          </p>
        </div>

        <div className="flex flex-col justify-between p-2 bg-gradient-to-tr from-black to-[#00E4F0] border-1 border-[#00E4F0] rounded-lg
        md:gap-8 md:p-3
        lg:gap-12 lg:p-6"> 
         <img src="/arrows.svg" className="w-[32px] h-[30px]
         md:w-[46px] md:h-[34px]
         lg:w-[54px] lg:h-[47px]
         xl:w-[65px] xl:h-[61px]"/>
          <p className="uppercase text-[10px]
          md:text-[12px]
          lg:text-[16px]
          xl:text-[20px]">
          Единый инструмент для масштабирования по всей стране
          </p>
        </div>
       </div>


       <p className="tracking-wider uppercase mt-[38px] mb-[38px] text-white text-[16px]
       md:text-[20px]
       lg:text-[26px]
       xl:text-[32px]">
500+ клиентов уже с нами
       </p>

    <div id="slider" className="m-3 max-w-full grid grid-cols-7 gap-4">
   <img id="slide" src="nf.png" className=""/>
   <img id="slide" src="ik.png" className=""/>
   <img id="slide" src="pk.png" className=""/>
   <img id="slide" src="optk.png" className=""/>
   <img id="slide" src="al.png" className=""/>
   <img id="slide" src="ss.png" className=""/>
   <img id="slide" src="dp.png" className=""/>


</div>

<p className="mt-[36px] m-2 uppercase text-white text-[16px]
       md:text-[20px]
       lg:text-[26px]
       xl:text-[32px]"> Технология </p>
<div className="grid grid-cols-2 gap-1">
<img src="/router2.png" className=""/>
    <div className="p-2 lg:p-4 flex flex-col justify-between text-white p-2 bg-gradient-to-tr from-black to-[#FF4C00] border-1 border-[#FF4C00] rounded-sm">
      <p className="mb-2 text-[9px]
       md:text-[14px]
       lg:text-[18px]
       xl:text-[20px]">Прокачайте свой интернет с высокоскоростными технологиями mrnet. Наш мультироутер суммирует несколько каналов связи в один (технология бондинг), значительно повышая устойчивость и скорость соединения!</p>
      <button className="p-1 font-bold uppercase text-black bg-[#00E4F0] rounded-full
          text-[8px] w-40 h-5
          md:text-[10px] md:w-50 md:h-6
          lg:text-[14px] lg:w-80 lg:h-9"> узнать больше </button>
    </div>
</div>

<div className="uppercase text-white mt-16 grid grid-cols-2 gap-4 max-w-full">
<p className="text-[16px]
       md:text-[20px]
       lg:text-[26px]
       xl:text-[32px]"> не балансируем </p>
<p className="text-[16px]
       md:text-[20px]
       lg:text-[26px]
       xl:text-[32px]"> а суммируем</p>
<img src="/oldtrain.png" className="w-full"/>
<img src="/newtrain.png" className="w-full"/>
</div>

<p className="mt-16 mb-3 uppercase text-white text-[16px]
       md:text-[20px]
       lg:text-[26px]
       xl:text-[32px]"> Настраивайте сеть и управляйте всеми <br/> устройствами через единый личный кабинет </p>
<div className="grid grid-cols-2">
<div className="text-white grid grid-row-2 gap-1 max-w-full">
<div className="flex flex-col justify-between p-4 bg-gradient-to-tr from-black to-[#00E4F0] border-1 border-[#00E4F0] rounded-xl">
<h4 className="uppercase text-[13px]
       md:text-[18px]
       lg:text-[23px]
       xl:text-[28px]"> мониторинг </h4>
<p className="text-[9px]
       md:text-[12px]
       lg:text-[15px]
       xl:text-[18px]"> Графики потребления трафика <br/>
Просмотр подключенных к мультироутеру сетевых устройств </p>
</div>
  <div className="flex flex-col justify-between p-4 bg-gradient-to-tr from-black to-[#00E4F0] border-1 border-[#00E4F0] rounded-xl">
    <p className="uppercase text-[13px]
       md:text-[18px]
       lg:text-[23px]
       xl:text-[28px]"> тонкая настройка </p>
<p className="text-[9px]
       md:text-[12px]
       lg:text-[15px]
       xl:text-[18px]"> Настройка тоннелей PPTP, L2TP, GRE, IPIP <br/>
Настройка пробросов портов </p>
  </div>
 </div>
 <img src="/laptop.png" alt="laptop" className="rounded-xl"/>
</div>
<button className="mx-auto block mt-8 font-bold uppercase text-black bg-[#00E4F0] rounded-full
          text-[8px] w-40 h-5
          md:text-[10px] md:w-50 md:h-6
          lg:text-[14px] lg:w-80 lg:h-9"> испытать все возможности </button>
<p className="mt-6 mb-8 uppercase text-white text-[16px]
       md:text-[20px]
       lg:text-[26px]
       xl:text-[32px]"> Решение, созданное айтишниками <br/> для айтишников </p>

<div className="grid grid-cols-3 gap-2">
  <div className="text-white p-4 lg:p-6 flex flex-col justify-around bg-gradient-to-tr from-black to-[#FF4C00] border-1 border-[#FF4C00] rounded-xl">
<p className="mb-4 uppercase text-[13px]
       md:text-[18px]
       lg:text-[23px]
       xl:text-[28px]"> Ценим ваше время </p>
<p className="text-[9px]
       md:text-[12px]
       lg:text-[15px]
       xl:text-[18px]"> Подключите мультироутер с быстрым интернетом всего за 7 минут. Наши устройства работают по принципу Plug'n'Play (подключи и пользуйся). <br/>
Вы получаете надёжную связь и отсутствие головной боли в виде договоров с разными провайдерами </p>
  </div>
    <div className="text-white p-4 lg:p-6 flex flex-col justify-around bg-gradient-to-tr from-black to-[#FF4C00] border-1 border-[#FF4C00] rounded-xl">
<p className="uppercase text-[13px]
       md:text-[18px]
       lg:text-[23px]
       xl:text-[28px]"> Безграничные Возможности </p>
<p className="text-[9px]
       md:text-[12px]
       lg:text-[15px]
       xl:text-[18px]"> Подберём оборудование для новых точек и оперативно подключим к интернету по любому адресу. <br/>
Всё это — без необходимости заключения дополнительных контрактов </p>
  </div>
  <div className="text-white p-4 lg:p-6 flex flex-col justify-around bg-gradient-to-tr from-black to-[#FF4C00] border-1 border-[#FF4C00] rounded-xl">
<p className="uppercase text-[13px]
       md:text-[18px]
       lg:text-[23px]
       xl:text-[28px]"> Индивидуальный подход </p>
<p className="text-[9px]
       md:text-[12px]
       lg:text-[15px]
       xl:text-[18px]"> Мы всегда идем навстречу клиенту, предлагая оптимальное по стоимости решение. <br/>
       Заполните заявку, и в рабочее время мы за 1 час сделаем расчёт </p>
  </div>
</div>


 <div className="mt-2 gap-2 grid grid-cols-2">
 <div className="flex flex-col justify-between text-black p-6 bg-gradient-to-tr from-[#FF4C00] via-[#B38BCE] to-[#00E4F0] rounded-xl"> 
<h2 className="tracking-tight font-extrabold uppercase text-[26px]
       md:text-[34px]
       lg:text-[42px]
       xl:text-[46px]"> Попробуйте 14 дней бесплатно </h2>
<p className="text-[13px]
       md:text-[18px]
       lg:text-[23px]
       xl:text-[28px]"> Развивайте свою инфру с mrnet. Без лишних затрат и костылей. Высокоскоростной интернет — удобно, эффективно! </p>
</div>
 <img src="/router3.png" alt="router3" className="w-full rounded-xl"/>
</div>

<button className="block mx-auto font-bold mt-8 text-black rounded-full bg-gradient-to-r from-[#FF4C00] via-[#B38BCE] to-[#00E4F0]
 text-[8px] w-40 h-5
  md:text-[10px] md:w-50 md:h-6
  lg:text-[14px] lg:w-80 lg:h-9
  xl:text-[20px] xl:w-85 xl:h-14"> НАЧАТЬ! </button>
<p className="text-white uppercase m-3 mt-16 mb-8 text-[16px]
       md:text-[20px]
       lg:text-[26px]
       xl:text-[32px]"> 95% клиентов выбирают <span className="lowercase text-[16px]
       md:text-[20px]
       lg:text-[26px]
       xl:text-[40px]"> mrnet </span> <br/> после тест-драйва</p>

//начало свайпер-контейнера
<div id="swiper-container" className="w-full h-full w-auto">
<Swiper modules={[Navigation, Pagination, Autoplay]}
       slidesPerView={3}
      spaceBetween={10}                                         
       navigation={{
         prevEl: '#prev-btn',
         nextEl: '#next-btn',
       }}
      pagination={{
       el: '#swiper-pagination',
       clickable: true,
       bulletClass: 'border-1 border-[#00E4F0] rounded-full w-[10px] h-[10px]',
       bulletActiveClass: '!bg-[#00E4F0]',
       renderBullet: (index, className) => {
            return `<span class="${className}"></span>`;
          },
}}
>

<div id="swiper-wrapper" className="m-2 gap-3"> 
       <SwiperSlide>
<div id="swiper-slide" className="w-auto flex flex-col justify-between p-2 bg-gradient-to-tr from-black to-[#00E4F0] border-1 border-[#00E4F0] rounded-md">
  <div className="flex justify-between text-[8px]
       md:text-[10px]
       lg:text-[12px]
       xl:text-[14px]"> 
<p className="text-[#00E4F0]"> ШОКОЛАДНИЦА <br/>
  Чистяков Марк
 </p>
<p className="text-white"> Начальник управления <br/> Управление эксплуатации и развития ИТ-сервисов
 </p>
</div>
<p className="text-white m-2 text-[9px]
       md:text-[12px]
       lg:text-[15px]
       xl:text-[18px]"> Мы обратились к mrnet, поскольку нам было необходимо обеспечить стабильный сигнал для видеонаблюдения, эквайринга и работы кафе в проблемных точках. Сотрудники компании предложили отличное решение: разделить сигнал на офис и зал, что повысило качество и отказоустойчивость. Сейчас мультироутеры mrnet стали основным интернет-каналом в некоторых точках, а в других локациях mrnet рассматривается в качестве резервного канала для надежности. На наш взгляд, ребята предлагают... 
 </p>
  </div>
  </SwiperSlide>

<SwiperSlide>
<div id="swiper-slide" className="w-auto flex flex-col justify-between p-2 bg-gradient-to-tr from-black to-[#00E4F0] border-1 border-[#00E4F0] rounded-md">
   <div className="flex justify-between text-[8px]
       md:text-[10px]
       lg:text-[12px]
       xl:text-[14px]"> 
<p className="text-[#00E4F0]"> ЕРМОЛИНО <br/>
  Тараканов Михаил
 </p>
<p className="text-white"> Руководитель <br/> СИТ АО «Подмосковия» 
 </p>
</div>
<p className="text-white m-2 text-[9px]
       md:text-[12px]
       lg:text-[15px]
       xl:text-[18px]"> У нас много торговых точек, и стабильный интернет — постоянная проблема. Мы пробовали разные решения, но это только усложняло ситуацию, добавляя путаницу со счетами с увеличением количества контрагентов. С mrnet мы смогли упорядочить документооборот и организовать управление оборудованием в одном удобном личном кабинете. Оперативная техническая поддержка стала для нас надежным помощником.
Теперь более 150 наших точек продаж используют mrnet как основной канал связи, и это только начало!
 </p>
  </div>
  </SwiperSlide>

<SwiperSlide>
  <div id="swiper-slide" className="w-auto flex flex-col justify-between p-2 bg-gradient-to-tr from-black to-[#00E4F0] border-1 border-[#00E4F0] rounded-md">
   <div className="flex justify-between text-[8px]
       md:text-[10px]
       lg:text-[12px]
       xl:text-[14px]"> 
<p className="text-[#00E4F0]"> АПТЕКИ 36,6 <br/>
  Константин Старцев
 </p>
<p className="text-white"> Руководитель департамента <br/> информационных технологий
 </p>
</div>
<p className="text-white m-2 text-[9px]
       md:text-[12px]
       lg:text-[15px]
       xl:text-[18px]"> Когда бизнес расширяется, особенно важна скорость партнёров и готовность помочь. Когда у провайдера в Великом Новгороде случилась авария, mrnet за несколько часов доставили мультироутер и удаленно настроили соединение в 8 из 12 наших аптек. Удобство подключения, возможность удаленного контроля всех точек из одного кабинета  и реактивная поддержка в telegram — важные преимущества mrnet!
 </p>
  </div>
  </SwiperSlide>

  <SwiperSlide>
  <div id="swiper-slide" className="w-auto flex flex-col justify-between p-2 bg-gradient-to-tr from-black to-[#00E4F0] border-1 border-[#00E4F0] rounded-md">
   <div className="flex justify-between text-[8px]
       md:text-[10px]
       lg:text-[12px]
       xl:text-[14px]"> 
<p className="text-[#00E4F0]"> "АЙКРАФТ" <br/>
  Максим Ландрок
 </p>
<p className="text-white"> Руководитель отдела <br/> технической поддержки
 </p>
</div>
<p className="text-white m-2 text-[9px]
       md:text-[12px]
       lg:text-[15px]
       xl:text-[18px]"> mrnet — наш надёжный партнёр в развитии и расширении бизнеса. Узнали про компанию от коллег из ИТ и не пожалели о выборе: подключают мгновенно, фактически за день, стабильный интернет обеспечен! Что еще важно — все расходы прозрачны и фиксированы, что позволяет планировать бюджет в любом регионе.
 </p>
  </div>
  </SwiperSlide>

</div>
</Swiper>


<div id="swiper-panel" className="mt-10 flex justify-between">
   <button id="prev-btn"><img src="/leftarrow.svg" alt="leftarrow" className="rounded-full p-2 border-1 border-[#00E4F0] w-[52px] h-[52px]"/></button>
   <div id="swiper-pagination" className="flex justify-center items-center gap-2">
   </div>
 <button id="next-btn"><img src="/rightarrow.svg" alt="rightarrow" className="rounded-full p-2 border-1 border-[#00E4F0] w-[52px] h-[52px]"/></button>
</div>

</div>
//конец свайпер-контейнера

<p className="m-2 mt-10 uppercase text-white text-[16px]
       md:text-[20px]
       lg:text-[26px]
       xl:text-[32px]"> Подключаем к стабильному интернету по всей России </p>

<img src="/map.png" alt="map"/>

<div className="flex justify-center m-2 gap-2">
<div className="clients flex">
     <img
          src="/red.svg"
          alt="red"
        />
        <h3 className="text-white m-1 text-[9px]
       md:text-[12px]
       lg:text-[15px]
       xl:text-[18px]"> Наши клиенты </h3>
</div>
<div className="sales flex">
       <img
          src="/white.svg"
          alt="white"
        />
        <h3 className="text-white m-1 text-[9px]
       md:text-[12px]
       lg:text-[15px]
       xl:text-[18px]"> Отделы продаж </h3>
</div>
</div>

<div className="mt-12 grid grid-cols-3 gap-2">
<div className="p-4 text-black font-extrabold tracking-tight uppercase p-2 bg-gradient-to-tr from-[#FF4C00] via-[#B38BCE] to-[#00E4F0] rounded-md text-[16px]
       md:text-[20px]
       lg:text-[26px]
       xl:text-[32px]">
 Хотите узнать <br/> больше, рассчитать стоимость или забрать устройство на бесплатный тест?
</div>
<div className="p-6 flex flex-col col-span-2 p-2 bg-gradient-to-r from-black to-[#00E4F0] border-1 border-[#00E4F0] rounded-xl">
<h2 className="m-2 whitespace-nowrap text-white uppercase text-[9px]
       md:text-[12px]
       lg:text-[15px]
       xl:text-[18px]">
  Услуга доступна только для юридических лиц
   </h2>
   <input type="text" placeholder="Ваше имя *"
  className="m-2 px-4 py-2 placeholder-[#B0B0B0] border border-[#00E4F0] rounded-full bg-black"
   />
<p className="m-3 text-white text-[9px]
       md:text-[12px]
       lg:text-[15px]
       xl:text-[18px]"> Оставьте ваши контакты </p>
<input type="text" placeholder="Ваш телефон +7 (___)___-__-__ *"
  className="m-2 px-4 py-2 placeholder-[#B0B0B0] border border-[#00E4F0] rounded-full bg-black"
   />
   <input type="text" placeholder="Ваш ник в tg"
  className="m-2 px-4 py-2 placeholder-[#B0B0B0] border border-[#00E4F0] rounded-full bg-black"
   />
   <div className="flex">
<Image
          src="/tif.svg"
          alt="tif"
          width={20}
          height={20}
        />
        <p className="text-[#B0B0B0] m-2 text-[6px]
       md:text-[9px]
       lg:text-[12px]
       xl:text-[15px]"> Я даю согласие на обработку моих персональных данных в форме обращения на странице сайта. Ознакомиться с условиями Политики обработки персональных данных ООО «НЬЮКОМ ДИСТРИБЬЮШН» </p>
   </div>
   <p className="text-[#B0B0B0] ml-2 text-[6px]
       md:text-[8px]
       lg:text-[10px]
       xl:text-[13px]"> * Поля, обязательные для заполнения </p>
<button className="block mx-auto mt-2 font-bold uppercase text-black rounded-full
          text-[8px] w-40 h-5
          md:text-[10px] md:w-50 md:h-6
          lg:text-[14px] lg:w-80 lg:h-9 bg-gradient-to-r from-[#FF4C00] via-[#B38BCE] to-[#00E4F0]"> НАЧАТЬ! </button>
   </div>
</div>
<div className="mt-5 mb-5 tracking-wider uppercase text-white text-[10px]
       md:text-[14px]
       lg:text-[18px]
       xl:text-[22px]"> Дефолтный подвал </div>
<footer className="grid grid-cols-4 gap-5 text-[#FFFFFF]">

  <div className="">
<p className="max-w-[333px] mb-4 text-[6px]
       md:text-[9px]
       lg:text-[12px]
       xl:text-[15px]"> ООО «Ньюком Дистрибьюшн», ОГРН: 1207700420784, Юридический адрес: 119017, Российская  Федерация, г. Москва,  ул. Большая Ордынка, д. 54 стр. 2 </p>
<img src="/logo.svg"
          alt="logo"
          width={185}
          height={41.26}
        />
<h3 className="mt-5 text-[6px]
       md:text-[9px]
       lg:text-[12px]
       xl:text-[15px]"> КАТЕГОРИЧЕСКИ НОВЫЙ ИНТЕРНЕТ ДЛЯ БИЗНЕСА </h3>
</div>

<div className="">
<p className="max-w-[333px] text-[6px]
       md:text-[9px]
       lg:text-[12px]
       xl:text-[15px]"> Почта: info@mrnet.ru График работы: по будням  с 9:00 до 19:00 по Москве Служба поддержки: Тел: 8 (495) 308-41-51 Тел: 8 (800) 600-35-38 Почта: helpdesk@mrnet.ru График работы: 24 </p>
<p className="mt-5 text-[6px]
       md:text-[9px]
       lg:text-[12px]
       xl:text-[15px]"> ©2025 mrnet.ru Все права защищены </p>
</div>

<div className="text-[6px]
       md:text-[9px]
       lg:text-[12px]
       xl:text-[15px]">
Пользовательское соглашение
Политика в отношении обработки персональных данных
Соглашение об обработке данных
Соглашение о порядке оказания услуг
Соглашение о технической поддержке
Требования по эксплуатации оборудования mrnet
Требования к серверным ресурсам для установки ПО

Инструкция по работе с личным кабинетом
Инструкция по эксплуатации мультироутера 04
Инструкция по эксплуатации мультироутера 05
Инструкция по эксплуатации мультироутера 06
Инструкция по эксплуатации мультироутера 07
</div>
<img   src="/end.png"
          alt="end"
          width={368}
          height={327}
        />
</footer> 
      </main>
    </div>

    </body>
    </html>
    );
 }
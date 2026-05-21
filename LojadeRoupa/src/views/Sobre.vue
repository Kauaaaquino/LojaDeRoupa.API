<template>
  <section class="sobre">

    <div class="container">

      <h1>KLK GRIFFES</h1>

      <p class="subtitle">
        Elegância, exclusividade e estilo.
      </p>

      <p>
        A KLK GRIFFES nasceu da amizade e do sonho de três amigos: Kauã, Luis e Kennedy. 
        Unidos pela paixão por moda, estilo e empreendedorismo, eles decidiram criar uma loja que representasse personalidade, elegância e atitude.
      </p>

      <p>
        A ideia surgiu em conversas entre amigos, onde perceberam que poderiam transformar o interesse que tinham por roupas e tendências em algo maior. Assim nasceu a KLK GRIFFES, uma marca criada para oferecer peças estilosas, modernas e de qualidade para quem gosta de se vestir bem.
        Desde o início, o objetivo dos três foi construir uma loja que fosse mais do que apenas vender roupas, mas sim transmitir confiança, 
        estilo e identidade para cada cliente. A KLK GRIFFES representa amizade, dedicação e a vontade de crescer juntos, levando moda e elegância para cada pessoa que conhece a marca.
      </p>

    </div>

  </section>
</template>

<style scoped>

/* --- FUNDO PROFISSIONAL --- */

.sobre{
  padding-top:120px;
  min-height:100vh;
  display:flex;
  align-items:center;
  justify-content:center;

  background:
  linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.65)),
  url("https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070");

  background-size:cover;
  background-position:center;
  background-attachment:fixed;

  color:white;
  text-align:center;
}

/* --- CARD CENTRAL --- */

.container{
  max-width:850px;
  margin:auto;
  background: rgba(0,0,0,0.75); /* fundo escuro elegante */
  padding:50px;
  border-radius:12px;
  box-shadow:0 20px 60px rgba(0,0,0,0.5);
}

/* --- TITULO --- */

h1{
  font-size:2.8rem;
  letter-spacing:4px;
  margin-bottom:10px;
}

/* --- SUBTITULO --- */

.subtitle{
  color:#c29b6b;
  font-size:1.1rem;
  margin-bottom:25px;
  letter-spacing:1px;
}

/* --- TEXTO --- */

p{
  font-size:1rem;
  line-height:1.8;
  color:#f1f1f1;
  margin-bottom:15px;
}

/* --- RESPONSIVO --- */

@media (max-width:768px){

.container{
  padding:30px;
}

h1{
  font-size:2rem;
}

}

</style>
import { ArrowDown, ArrowRight, BookOpen, Heart, ShieldCheck, Users, Compass, GraduationCap, MessageCircle, Headphones, Sparkles, LockKeyhole, Menu, Play, CalendarDays, Radio, Sprout } from "lucide-react";

const topics = [
  { icon: Heart, title: "Santé", color: "pink", text: "Des informations fiables sur la santé, le consentement et le bien-être, sans jugement." },
  { icon: Compass, title: "Orientation", color: "lilac", text: "Explore tes talents, découvre des métiers et imagine un parcours qui te ressemble." },
  { icon: GraduationCap, title: "Avenir", color: "gold", text: "Des ressources, des mentors et des idées pour avancer dans tes projets." },
];

const services = [
  { icon: MessageCircle, title: "Chatbot SOA", tag: "À ton écoute", color: "lilac", text: "Pose tes questions en toute confidentialité et découvre des réponses adaptées." },
  { icon: CalendarDays, title: "Parler à un professionnel", tag: "Prendre rendez-vous", color: "pink", text: "Trouve une personne de confiance et un accompagnement près de chez toi." },
  { icon: Users, title: "Communauté bienveillante", tag: "Échanger librement", color: "gold", text: "Partage tes expériences et apprends des parcours d’autres jeunes." },
  { icon: Radio, title: "Lives & sensibilisation", tag: "En direct", color: "lilac", text: "Participe à des discussions et découvre des vidéos éducatives." },
  { icon: ShieldCheck, title: "Écoute & protection", tag: "Un espace sûr", color: "mint", text: "Trouve des repères et les bons contacts si tu as besoin d’aide." },
];

const resources = [
  { icon: BookOpen, title: "Mieux connaître mon corps", kind: "Santé", color: "pink", time: "5 min de lecture" },
  { icon: ShieldCheck, title: "Le consentement, simplement", kind: "Bien-être", color: "lilac", time: "Guide pratique" },
  { icon: Compass, title: "Trouver sa voie pas à pas", kind: "Orientation", color: "gold", time: "Conseils & exercices" },
];

function Logo() {
  return <a className="brand" href="#accueil" aria-label="SOA, accueil"><span className="brand-mark image-mark"><img src="/logo.jpeg" alt="" /></span><span><b>SOA</b><small>Santé · Orientation · Avenir</small></span></a>;
}

export default function Home() {
  return (
    <main id="accueil">
      <header className="header"><div className="nav-wrap"><Logo /><nav className="desktop-nav"><a className="active" href="#accueil">Accueil</a><a href="#services">Nos services</a><a href="#ressources">Ressources</a><a href="#communaute">Communauté</a><a href="#apropos">À propos</a></nav><div className="nav-actions"><a className="login" href="#contact">Se connecter</a><a className="button button-small" href="#contact">Nous rejoindre <ArrowRight size={15}/></a></div><button className="menu-button" aria-label="Ouvrir le menu"><Menu/></button></div></header>

      <section className="hero"><div className="hero-inner"><div className="hero-copy"><span className="eyebrow"><Sparkles size={14}/> Un espace pensé pour toi</span><h1>Des jeunes informés,<br/>protégés et confiants<br/>pour un <em>meilleur avenir.</em></h1><p>SOA accompagne les jeunes à Madagascar autour de la santé, de l’orientation et du développement personnel, avec des informations fiables et une écoute bienveillante.</p><div className="hero-buttons"><a className="button" href="#services">Découvrir SOA <ArrowRight size={17}/></a><a className="button button-outline" href="#apropos">En savoir plus</a></div><div className="trust-row"><span><LockKeyhole/> Gratuit & confidentiel</span><span><ShieldCheck/> Des repères fiables</span><span><Users/> Pour les 13–30 ans</span></div></div><div className="hero-art"><div className="sun-shape"/><div className="orb orb-one"/><div className="orb orb-two"/><div className="photo-frame"><img className="hero-people" src="/image-personne.png" alt="Quatre jeunes réunis autour d’un ordinateur portable"/><div className="photo-caption"><span>Écouter<br/>S’informer<br/>S’orienter<br/>Avancer</span></div></div><div className="note note-top">Ta voix<br/>compte ! <span>✳</span></div><div className="float-card"><span className="float-icon"><Heart size={18}/></span><span><b>Tu n’es pas seul·e</b><small>On avance ensemble.</small></span></div><div className="spark spark-a">✳</div><div className="spark spark-b">✳</div></div></div><div className="hero-wave"/></section>

      <section className="topics section-wrap" aria-label="Nos thématiques">{topics.map(({icon: Icon,title,color,text})=><a className={`topic-card ${color}`} href="#ressources" key={title}><span className="topic-icon"><Icon/></span><div><h2>{title}</h2><p>{text}</p></div><span className="round-arrow"><ArrowRight/></span><span className="topic-decoration">✳</span></a>)}</section>

      <section className="impact section-wrap"><div className="impact-item"><span><Users/></span><div><b>Une communauté</b><small>de jeunes qui s’entraident</small></div></div><div className="impact-item"><span><BookOpen/></span><div><b>Des ressources</b><small>claires et accessibles</small></div></div><div className="impact-item"><span><Headphones/></span><div><b>Une écoute</b><small>confidentielle et humaine</small></div></div><div className="impact-item"><span><ShieldCheck/></span><div><b>Un espace sûr</b><small>pour poser tes questions</small></div></div></section>

      <section className="about section-wrap" id="apropos"><div className="about-visual"><div className="about-blob"><Sprout size={88}/></div><div className="quote-card">« J’ai le droit de poser mes questions et de construire mon avenir à mon rythme. »<span>— L’esprit SOA</span></div><div className="tiny-star">✳</div></div><div className="about-copy"><span className="eyebrow">Notre mission</span><h2>Briser l’isolement.<br/><em>Ouvrir les possibles.</em></h2><p>Nous réunissons des outils numériques et des relais de proximité pour que chaque jeune puisse trouver des informations utiles, une écoute respectueuse et des pistes concrètes pour la suite.</p><a className="text-link" href="#contact">Découvrir notre démarche <ArrowRight size={17}/></a></div><div className="steps-card"><h3>Comment ça marche ?</h3>{["Je découvre un sujet qui me concerne","Je choisis les ressources qui m’aident","Je demande à parler si j’en ai besoin","J’avance à mon rythme, sans jugement"].map((s,i)=><div className="step" key={s}><span>{i+1}</span><p>{s}</p></div>)}</div></section>

      <section className="services section-wrap" id="services"><div className="section-heading"><span className="eyebrow">Nos services</span><h2>Un accompagnement complet et sécurisé<br/>pour <em>avancer sereinement.</em></h2><p>Des outils simples et des personnes à l’écoute, pour t’aider selon tes besoins.</p></div><div className="service-grid">{services.map(({icon:Icon,title,tag,color,text})=><article className={`service-card ${color}`} key={title}><span className="service-icon"><Icon/></span><div className="service-content"><h3>{title}</h3><span className="tag">{tag}</span><p>{text}</p><a href="#contact">En savoir plus <span className="service-arrow"><ArrowRight size={17}/></span></a></div><span className="service-spark">✳</span></article>)}</div><div className="center-action"><a className="button" href="#contact">Découvrir tous nos services <ArrowRight size={18}/></a></div></section>

      <section className="resources section-wrap" id="ressources"><div className="section-title-row"><div><span className="eyebrow">À lire & à découvrir</span><h2>Des contenus pour <em>toi.</em></h2></div><a className="text-link" href="#contact">Toutes les ressources <ArrowRight size={17}/></a></div><div className="resource-grid">{resources.map(({icon:Icon,title,kind,color,time})=><a href="#contact" className={`resource-card ${color}`} key={title}><div className="resource-art"><span><Icon/></span><i/><b>SOA</b></div><div className="resource-info"><span className="resource-kind">{kind}</span><h3>{title}</h3><p>{time} <ArrowRight size={15}/></p></div></a>)}</div></section>

      <section className="community section-wrap" id="communaute"><div className="community-copy"><span className="eyebrow">La communauté SOA</span><h2>Grandir, ça se fait aussi <em>ensemble.</em></h2><p>Des échanges, des témoignages et des rencontres pour s’inspirer et se sentir moins seul·e.</p><a className="button button-light" href="#contact">Explorer la communauté <ArrowRight size={16}/></a></div><div className="community-art"><div className="chat-bubble">Chaque question<br/>mérite une écoute. <Heart size={17}/></div><div className="community-circle c1"/><div className="community-circle c2"/><div className="community-people"><span>☺</span><span>☺</span><span>☺</span></div><div className="play-button"><Play fill="currentColor" size={20}/></div></div></section>

      <section className="help-banner section-wrap" id="contact"><div className="help-icon"><Headphones/></div><div><h2>Besoin d’en parler ?</h2><p>Tu peux commencer par explorer les ressources, ou nous écrire pour en savoir plus.</p></div><a href="mailto:contact@soa.mg" className="button button-dark">Nous contacter <ArrowRight size={17}/></a><span className="help-decoration">✳</span></section>

      <footer className="footer"><div className="footer-main section-wrap"><div className="footer-brand"><Logo/><p>Un espace pour s’informer,<br/>être accompagné·e et grandir.</p></div><div><h3>Découvrir</h3><a href="#accueil">Accueil</a><a href="#services">Nos services</a><a href="#ressources">Ressources</a></div><div><h3>Thématiques</h3><a href="#ressources">Santé & bien-être</a><a href="#ressources">Orientation</a><a href="#ressources">Avenir</a></div><div><h3>À propos</h3><a href="#apropos">Notre mission</a><a href="#communaute">Communauté</a><a href="#contact">Nous contacter</a></div><div className="footer-note"><span>Fait avec soin à Madagascar <Heart size={14}/></span><small>Un projet imaginé par l’équipe LeaderSipa</small></div></div><div className="footer-bottom section-wrap"><span>© 2026 SOA · Santé · Orientation · Avenir</span><span>Confidentialité · Mentions légales</span><a href="#accueil">Retour en haut <ArrowDown className="up" size={14}/></a></div></footer>
    </main>
  );
}

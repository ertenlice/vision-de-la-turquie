const questions = [
["Histoire et héritages","L’héritage ottoman devrait-il occuper une place plus importante dans le récit national turc ?","ottoman"],
["Histoire et héritages","La fondation de la République en 1923 représente-t-elle une rupture politique nécessaire ?","kemalisme"],
["Histoire et héritages","L’histoire officielle devrait-elle présenter davantage les expériences des communautés non turques ?","pluralisme"],
["Histoire et héritages","Les réformes de l’époque d’Atatürk restent-elles une référence utile pour moderniser le pays ?","kemalisme"],
["Histoire et héritages","L’État devrait-il reconnaître davantage les violences et discriminations passées envers différentes communautés ?","pluralisme"],
["Histoire et héritages","Les mémoires ottomane et républicaine peuvent-elles être valorisées ensemble ?","pluralisme"],
["Histoire et héritages","Le cadre actuel de l’État turc devrait-il pouvoir être profondément remis en question ?","rupture"],
["République, laïcité et identité","La laïcité doit-elle rester un principe central de l’État turc ?","laicite"],
["République, laïcité et identité","L’État devrait-il être strictement neutre entre convictions religieuses et non religieuses ?","laicite"],
["République, laïcité et identité","Les institutions publiques devraient-elles pouvoir financer ou administrer des services religieux ?","religion"],
["République, laïcité et identité","L’identité nationale devrait-elle être définie par la citoyenneté plutôt que par l’origine ethnique ?","civique"],
["République, laïcité et identité","La langue turque doit-elle rester la seule langue officielle de l’État central ?","unitaire"],
["République, laïcité et identité","L’enseignement devrait-il transmettre un attachement commun à la République et à ses institutions ?","republicain"],
["République, laïcité et identité","La définition de la nation turque devrait-elle reconnaître explicitement sa diversité culturelle ?","pluralisme"],
["Peuples, langues et minorités","Les langues kurde, arménienne, arabe, grecque et autres devraient-elles bénéficier d’une protection publique renforcée ?","minorites"],
["Peuples, langues et minorités","Les citoyens devraient-ils pouvoir recevoir certains services publics dans leur langue maternelle ?","minorites"],
["Peuples, langues et minorités","La Turquie devrait-elle reconnaître davantage les identités culturelles et historiques de ses minorités ?","pluralisme"],
["Peuples, langues et minorités","Les droits collectifs des minorités devraient-ils être garantis par la Constitution ?","minorites"],
["Peuples, langues et minorités","Une citoyenneté commune devrait-elle primer sur toute distinction d’origine ou de confession ?","civique"],
["Peuples, langues et minorités","Les politiques publiques devraient-elles lutter plus activement contre les discriminations ethniques ?","minorites"],
["Question kurde et organisation territoriale","La question kurde doit-elle être traitée prioritairement par le dialogue politique ?","dialogue"],
["Question kurde et organisation territoriale","La langue kurde devrait-elle disposer d’un statut officiel dans les régions où elle est largement parlée ?","kurde"],
["Question kurde et organisation territoriale","Les collectivités locales devraient-elles obtenir davantage de compétences et de ressources ?","decentralisation"],
["Question kurde et organisation territoriale","Un système fédéral pourrait-il être une solution adaptée à la diversité de la Turquie ?","federalisme"],
["Question kurde et organisation territoriale","Les régions à majorité kurde devraient-elles pouvoir bénéficier d’une autonomie politique constitutionnelle ?","autonomie_kurde"],
["Question kurde et organisation territoriale","L’intégrité territoriale de la Turquie doit-elle rester un principe intangible ?","unitaire"],
["Question kurde et organisation territoriale","Les habitants d’une région devraient-ils pouvoir décider démocratiquement de son degré d’autonomie ?","federalisme"],
["Économie et modèle social","Les secteurs stratégiques (énergie, transports, santé) devraient-ils être majoritairement contrôlés par l’État ?","socialisme"],
["Économie et modèle social","La redistribution des richesses devrait-elle être renforcée, même avec une fiscalité plus élevée ?","socialisme"],
["Économie et modèle social","Les syndicats devraient-ils disposer d’un pouvoir de négociation beaucoup plus important ?","socialisme"],
["Économie et modèle social","L’État devrait-il garantir un accès universel et largement public à la santé et à l’éducation ?","socialisme"],
["Économie et modèle social","La concurrence et l’initiative privée devraient-elles jouer le rôle principal dans l’économie ?","liberalisme"],
["Économie et modèle social","Les petites entreprises devraient-elles bénéficier de moins de réglementations et de charges ?","liberalisme"],
["Économie et modèle social","La planification publique est-elle nécessaire pour réduire les inégalités régionales ?","socialisme"],
["Religion et société","Les convictions religieuses devraient-elles rester une affaire privée, sans privilège institutionnel ?","laicite"],
["Religion et société","Les communautés religieuses devraient-elles pouvoir organiser librement leurs activités dans le respect du droit commun ?","religion"],
["Religion et société","L’État devrait-il reconnaître institutionnellement les différentes traditions religieuses présentes dans le pays ?","pluralisme"],
["Religion et société","Les règles civiles devraient-elles primer sur toute norme religieuse dans les institutions publiques ?","laicite"],
["Religion et société","La société devrait-elle évoluer vers davantage de libertés individuelles concernant les modes de vie ?","libertes"],
["Régime politique et institutions","La Turquie devrait-elle revenir à un régime parlementaire renforçant le contrôle du gouvernement ?","parlementarisme"],
["Régime politique et institutions","La justice devrait-elle être protégée de toute influence directe de l’exécutif ?","democratie"],
["Régime politique et institutions","Les pouvoirs des régions et municipalités devraient-ils être inscrits et protégés par la Constitution ?","federalisme"],
["Régime politique et institutions","Les forces armées doivent-elles rester strictement sous l’autorité des institutions civiles élues ?","democratie"],
["Régime politique et institutions","Les référendums nationaux devraient-ils être davantage utilisés pour les grandes réformes ?","democratie"],
["Politique étrangère et géopolitique","La Turquie devrait-elle poursuivre une politique étrangère indépendante des grandes puissances ?","souverainisme"],
["Politique étrangère et géopolitique","L’adhésion à l’Union européenne devrait-elle rester un objectif politique possible ?","europe"],
["Politique étrangère et géopolitique","La Turquie devrait-elle privilégier ses relations avec les pays voisins et les organisations régionales ?","regionalisme"],
["Politique étrangère et géopolitique","La politique étrangère devrait-elle accorder une place prioritaire aux droits humains et au droit international ?","droits"],
["Politique étrangère et géopolitique","La Turquie devrait-elle maintenir une coopération de défense étroite avec l’OTAN tout en gardant son autonomie ?","souverainisme"],
["Politique étrangère et géopolitique","La Turquie devrait-elle jouer un rôle de médiation et de coopération entre l’Europe, le Caucase et le Moyen-Orient ?","regionalisme"]
];
const labels=["Pas du tout d’accord","Plutôt pas d’accord","Ni d’accord ni pas d’accord","Plutôt d’accord","Tout à fait d’accord"];
const names={ottoman:"Valorisation de l’héritage ottoman",kemalisme:"Kémalisme et républicanisme",pluralisme:"Pluralisme culturel",rupture:"Remise en question du cadre étatique",laicite:"Laïcité",religion:"Liberté et place des religions",civique:"Citoyenneté civique",unitaire:"Unité territoriale",republicain:"Républicanisme",minorites:"Droits des minorités",kurde:"Reconnaissance kurde",decentralisation:"Décentralisation",federalisme:"Fédéralisme",autonomie_kurde:"Autonomie kurde",dialogue:"Dialogue politique",socialisme:"Économie sociale et intervention publique",liberalisme:"Libéralisme économique",libertes:"Libertés individuelles",parlementarisme:"Parlementarisme",democratie:"Contrepoids démocratiques",souverainisme:"Souveraineté",europe:"Orientation européenne",regionalisme:"Coopération régionale",droits:"Droits humains"};
let answers=Array(50).fill(null),index=0,attachment=5;
const $=id=>document.getElementById(id);
function show(id){["intro","quiz","attachment","result"].forEach(x=>$(x).classList.toggle("hidden",x!==id))}
function render(){
 const q=questions[index];$("counter").textContent=`Question ${index+1} / 50`;$("percent").textContent=`${Math.round((index+1)/50*100)} %`;$("bar").style.width=`${(index+1)/50*100}%`;$("section").textContent=q[0];$("question").textContent=q[1];$("choices").innerHTML="";
 labels.forEach((label,i)=>{const b=document.createElement("button");b.className="choice"+(answers[index]===i+1?" selected":"");b.innerHTML='<span class="dot"></span><span>'+label+'</span>';b.onclick=()=>{answers[index]=i+1;render()};$("choices").appendChild(b)});
 $("prev").disabled=index===0;$("prev").style.opacity=index===0?".35":"1";$("next").textContent=index===49?"Terminer les 50 questions →":"Suivant →";$("next").disabled=answers[index]===null;
}
$("start").onclick=()=>{show("quiz");render()};$("prev").onclick=()=>{if(index>0){index--;render()}};$("next").onclick=()=>{if(answers[index]===null)return;if(index<49){index++;render()}else show("attachment")};
$("attachmentRange").oninput=e=>{$("attachValue").textContent=e.target.value+"/10";attachment=+e.target.value};$("backToLast").onclick=()=>{index=49;show("quiz");render()};
function calc(){
 const totals={},counts={};questions.forEach((q,i)=>{const k=q[2];totals[k]=(totals[k]||0)+(answers[i]-1)*25;counts[k]=(counts[k]||0)+1});
 const score={};Object.keys(totals).forEach(k=>score[k]=Math.round(totals[k]/counts[k]));
 const g=k=>score[k]??50;
 const profiles=[
 ["Turquie laïque et républicaine",(g("kemalisme")+g("laicite")+g("republicain"))/3,"Tu privilégies les principes républicains, la laïcité et les institutions civiles."],
 ["Turquie socialiste",g("socialisme"),"Tu accordes une place importante à la redistribution, aux services publics et à l’intervention économique de l’État."],
 ["Turquie nationaliste et unitaire",(g("unitaire")+g("souverainisme"))/2,"Tu mets l’accent sur la souveraineté, la continuité nationale et l’intégrité territoriale."],
 ["Turquie fédérale et décentralisée",(g("federalisme")+g("decentralisation"))/2,"Tu es proche d’un partage constitutionnel des compétences et d’une autonomie accrue des territoires."],
 ["Autonomie kurde et reconnaissance politique",(g("autonomie_kurde")+g("kurde"))/2,"Tu soutiens la reconnaissance de l’identité kurde et des mécanismes d’autonomie politique."],
 ["Pluralisme et autonomie des minorités",(g("minorites")+g("pluralisme"))/2,"Tu privilégies la reconnaissance des identités, des langues et des droits des différentes communautés."],
 ["Turquie pluraliste et équilibrée",(g("pluralisme")+g("democratie")+g("civique"))/3,"Tu combines pluralisme, citoyenneté commune et garanties démocratiques."],
 ["République parlementaire et démocratique",(g("parlementarisme")+g("democratie"))/2,"Tu mets en avant le contrôle parlementaire, l’indépendance de la justice et les contre-pouvoirs."]
 ];
 if(attachment<=3&&g("autonomie_kurde")>=60)profiles.push(["Remise en question de l’État actuel, centrée sur l’autonomie kurde",(g("autonomie_kurde")+g("kurde")+g("rupture"))/3,"Tu associes un faible attachement à l’État turc à une forte demande de reconnaissance et d’autonomie kurdes."]);
 if(attachment<=3&&g("minorites")>=60)profiles.push(["Remise en question de l’État actuel, centrée sur l’autonomie des minorités",(g("minorites")+g("pluralisme")+g("rupture"))/3,"Tu associes un faible attachement à l’État turc à une forte demande d’autonomie et de garanties collectives pour les minorités."]);
 profiles.sort((a,b)=>b[1]-a[1]);const top=profiles[0];$("profile").textContent=top[0];$("summary").textContent=top[2];$("attachResult").textContent=attachment+"/10";
 const rows=Object.entries(names).map(([k,n])=>[n,g(k)]).sort((a,b)=>b[1]-a[1]);$("axes").innerHTML=rows.map(([n,v])=>'<div class="axis"><div class="axisrow"><span>'+n+'</span><b>'+v+'/100</b></div><div class="axistrack"><div class="axisfill" style="width:'+v+'%"></div></div></div>').join("");
 const close=profiles.filter(p=>top[1]-p[1]<=8).map(p=>p[0]);$("interpretation").textContent="Ton profil dominant est « "+top[0]+" ». "+(close.length>1?"Plusieurs orientations sont proches : "+close.join(", ")+".":"Les autres dimensions restent visibles dans les scores ci-dessus.")+" Le score d’attachement à l’État turc est présenté séparément : il ne détermine pas ton orientation.";show("result");window.scrollTo({top:0,behavior:"smooth"});
}
$("showResult").onclick=calc;$("print").onclick=()=>window.print();$("restart").onclick=()=>{answers=Array(50).fill(null);index=0;attachment=5;$("attachmentRange").value=5;$("attachValue").textContent="5/10";show("intro");window.scrollTo(0,0)};

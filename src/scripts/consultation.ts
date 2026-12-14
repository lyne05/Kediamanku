export const consultationRecipient='628975373377';
type Brief={name:string;phone?:string;email?:string;room:string;note:string};
export function consultationWhatsAppUrl(brief:Brief){
 const line=(value:string|undefined,max:number)=>(value||'').replace(/[\r\n]/g,' ').trim().slice(0,max);
 const name=line(brief.name,120),room=line(brief.room,120),note=brief.note.trim().slice(0,4000);
 if(!name||!room||!note)throw Error('Lengkapi nama, layanan, dan kebutuhan konsultasi.');
 const message=['Halo tim Kediamanku, saya ingin berkonsultasi.','',`Nama: ${name}`,...(brief.phone?[`WhatsApp: ${line(brief.phone,80)}`]:[]),...(brief.email?[`Email: ${line(brief.email,200)}`]:[]),`Layanan: ${room}`,'','Kebutuhan:',note].join('\n');
 return `https://wa.me/${consultationRecipient}?text=${encodeURIComponent(message)}`;
}
export function sendConsultation(form:HTMLFormElement,status:HTMLElement){
 if(!form.reportValidity())return;
 const data=new FormData(form);
 try{
  const url=consultationWhatsAppUrl({name:String(data.get('name')||''),phone:String(data.get('phone')||''),email:String(data.get('email')||''),room:String(data.get('room')||''),note:String(data.get('note')||'')});
  status.textContent='WhatsApp Kediamanku sedang dibuka. Tekan Kirim di WhatsApp untuk mengirim brief Anda.';
  window.location.assign(url);
 }catch(error){status.textContent=error instanceof Error?error.message:'Brief belum dapat dibuka. Silakan coba lagi.';}
}

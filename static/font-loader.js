/* Activate Google Fonts only once its non-render-blocking stylesheet has arrived. */
(()=>{
  const link=document.getElementById('gs-google-fonts');
  if(!link)return;
  const activate=()=>{link.media='all'};
  // A cached stylesheet may finish before this deferred script runs.
  link.addEventListener('load',activate,{once:true});
  if(link.sheet)activate();
})();

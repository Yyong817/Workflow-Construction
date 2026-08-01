let deferredInstallPrompt=null;
const installButton=document.getElementById('installBtn');
const installSheet=document.getElementById('installSheet');
const installSteps=document.getElementById('installSteps');
const confirmInstall=document.getElementById('confirmInstall');
const isIOS=/iphone|ipad|ipod/i.test(navigator.userAgent);
const isStandalone=window.matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
if('serviceWorker' in navigator&&location.protocol!=='file:')window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js'));
if(installButton&&!isStandalone){installButton.hidden=false;installButton.addEventListener('click',openInstall)}
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();deferredInstallPrompt=event;if(installButton)installButton.hidden=false});
window.addEventListener('appinstalled',()=>{deferredInstallPrompt=null;if(installButton)installButton.hidden=true;closeInstall();notify('yuyuos 已安装到手机')});
function openInstall(){if(!installSheet)return;if(isIOS){installSteps.innerHTML='<li>点击 Safari 底部的“分享”按钮</li><li>向下滑动并选择“添加到主屏幕”</li><li>点击右上角“添加”</li>';confirmInstall.textContent='我知道了'}else if(!deferredInstallPrompt){installSteps.innerHTML='<li>请使用 Chrome 或 Edge 打开此页面</li><li>打开浏览器菜单，选择“安装应用”或“添加到主屏幕”</li><li>确认安装，即可全屏离线使用</li>';confirmInstall.textContent='我知道了'}installSheet.classList.add('show');installSheet.setAttribute('aria-hidden','false')}
function closeInstall(){if(!installSheet)return;installSheet.classList.remove('show');installSheet.setAttribute('aria-hidden','true')}
document.getElementById('closeInstall')?.addEventListener('click',closeInstall);
installSheet?.addEventListener('click',e=>{if(e.target===installSheet)closeInstall()});
confirmInstall?.addEventListener('click',async()=>{if(deferredInstallPrompt){deferredInstallPrompt.prompt();await deferredInstallPrompt.userChoice;deferredInstallPrompt=null}else closeInstall()});
function notify(message){const node=document.getElementById('toast');if(!node)return;node.textContent=message;node.classList.add('show');setTimeout(()=>node.classList.remove('show'),1800)}

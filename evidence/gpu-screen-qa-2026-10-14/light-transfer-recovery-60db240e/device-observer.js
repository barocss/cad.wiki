(() => {
  const qa = {records:[], devices:[]};
  Object.defineProperty(window,'__qaGpu',{value:qa});
  const request = GPUAdapter.prototype.requestDevice;
  const destroy = GPUDevice.prototype.destroy;
  GPUDevice.prototype.destroy = function(...args) {
    const row = qa.records[qa.devices.indexOf(this)];
    if(row) row.destroyCalls++;
    return Reflect.apply(destroy,this,args);
  };
  GPUAdapter.prototype.requestDevice = async function(...args) {
    const device = await Reflect.apply(request,this,args);
    const row = {id:qa.records.length,adapter:{vendor:this.info.vendor,architecture:this.info.architecture,device:this.info.device,description:this.info.description},features:[...device.features],destroyCalls:0,lost:null};
    qa.records.push(row);qa.devices.push(device);
    device.lost.then(info=>{row.lost={reason:info.reason,message:info.message};},error=>{row.lost={rejected:String(error)};});
    return device;
  };
})();

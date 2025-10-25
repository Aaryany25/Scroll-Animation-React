import React, { use, useEffect, useRef, useState } from 'react'

function App() {
  //Current and Max Index
  const [Vals, setVals] = useState({
    currentIndex:0,
    MaxIndex:228,
  })
  const ImageObject = useRef([])
  const ImgLoaded = useRef(0)
  const canvasRef = useRef(null)
  //PreLoading 
  useEffect(() => {
    PreLoad()
  console.log(ImageObject.current)

  })
  
const PreLoad = ()=>{
  for(let i=0;i<Vals.MaxIndex;i++){
    const ImgURL = `./frames/frame_${i.toString().padStart(4,"0")}.jpeg`
    const img = new Image()
    img.src = ImgURL
    img.onload=()=>{
      ImgLoaded.current++;
    if(ImgLoaded.current === Vals.MaxIndex){
      console.log("done")
      LoadImage(Vals.currentIndex)
    }
    
    }
    ImageObject.current.push(img)
  }
}
//Loading
const LoadImage = (index)=>{
if(index>0 && index<=Vals.MaxIndex){
  const img= ImageObject.current[index]
  canvas = canvasRef.current;
  if(canvas && img){
    let context = canvas.getContext("2d");
if(context){
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const scaleX = canvas.width/img.width
  const scaleY = canvas.height/img.height;
  const scale= Math.max(scaleX,scaleY)

  const NewWidth = img.width*scale;
  const newHeight = img.height*scale;

  const offSetX = (canvas.width-NewWidth)/2;
  const offSetY = (canvas.height-newHeight)/2;
  context.clearRect(0,0,canvas.width,canvas.height)
  context.imageSmoothingEnabled = true;
  context.imageSmoothingQuality ="high"
  context.drawImage(img, offSetX, offSetY, NewWidth, newHeight)

  // context.draw(img,offSetX,offSetY,NewWidth,newHeight)
  setVals((prev)=>({
    ...prev,
    currentIndex:index
  }))
}
  }
}
}
  return (
    <div className='w-ful  bg-zinc-900'>
      <div className='w-full h-[400vh]'>
        <div className='w-full h-screen sticky top-0 left-0'>
          <canvas className='w-full h-screen' ref={canvasRef}></canvas>
        </div>
      </div>
    </div>
  )
}

export default App

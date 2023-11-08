import React, { SetStateAction, useRef, useState } from "react";
import classes from "./ImageDisplay.module.css";
import domtoimage from "dom-to-image-more";
import html2canvas from "html2canvas";
import FileSaver from "file-saver";

import ReactPanZoom from "react-image-pan-zoom-rotate";
import { HexColorPicker } from "react-colorful";

function ImageDisplay() {
  const [url, setUrl] = useState<string>(
    "https://upload.wikimedia.org/wikipedia/commons/1/15/Flower-IMG_0314.JPG"
  );
  const [topText, setTopText] = useState<string>("");
  const [bottomText, setBottomText] = useState<string>("");

  
  const [selectedColor, setSelectedColor] = useState<string>("#000");


  //const imageRef = useRef<HTMLImageElement>();

  const [img, setImg] = useState();
  //https://img.xcitefun.net/users/2009/09/116132,xcitefun-flowers-3.jpg
  //https://images.unsplash.com/photo-1533450718592-29d45635f0a9?ixlib=rb-1.2.1&q=80&fm=jpg&crop=entropy&cs=tinysrgb&w=1080&fit=max&ixid=eyJhcHBfaWQiOjEyMDd9

  //https://api.slingacademy.com/public/sample-photos/3.jpeg

  const urlInputRef = useRef<HTMLInputElement>(null);

  //   const onSubmitHandler = (event: React.FormEvent) => {
  //     //setUrl( )
  //     event.preventDefault();

  //     const urlInput = urlInputRef.current?.value;

  //     if (urlInput && urlInput.trim().length > 0) {
  //       setUrl(urlInput);
  //     }

  //   };

  const onSubmitHandler = async (event: React.FormEvent) => {
    //setUrl( )
    event.preventDefault();

    const source = urlInputRef.current?.value;

    if (source && source.trim().length > 0) {
      const res = await fetch(urlInputRef.current?.value );
      const imageBlob = await res.blob();
      const imageObjectURL = URL.createObjectURL(imageBlob);
      console.log(imageObjectURL);
      setUrl(imageObjectURL);
    }
  };

  const textHandler = (event: React.ChangeEvent<HTMLInputElement>) => {
    event.preventDefault();
    console.log(event);

    if (event.target.id === "top") {
      setTopText(event.target.value);
    } else {
      setBottomText(event.target.value);
    }
  };

  const saveHandler = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();

    // domtoimage.toBlob(document.getElementById('memePreview')).then(function (blob : any) {
    //     window.saveAs(blob, 'my-meme.png');
    // });

    // domtoimage
    // .toJpeg(document.getElementById('memePreview'), { quality: 0.95 })
    // .then(function (dataUrl: string) {
    //     var link = document.createElement('a');
    //     link.download = 'my-image-name.jpeg';
    //     link.href = dataUrl;
    //     link.click();
    // });

    // domtoimage
    // .toPng(document.getElementById('container'), {copyDefaultStyles: true})
    // .then(function (dataUrl: string) {
    //     var img = new Image();
    //     img.src = dataUrl;
    //     document.body.appendChild(img);
    // })
    // .catch(function (error: Error) {
    //     console.error('oops, something went wrong!', error);
    // });

    //html2canvas(document.getElementById('invoice-panel'), { letterRendering: 1, allowTaint     : true, onrendered     : function (canvas) {                 } });
    html2canvas(document.getElementById("memePreview")!, {
      allowTaint: true,
    }).then((canvas) => {
      document.body.appendChild(canvas);
      canvas.toBlob(function (blob: any) {
        FileSaver.saveAs(blob, "my_image.jpg");

        //     const link = document.createElement('a');
        // link.download = "mem.png"
        // link.href = URL.createObjectURL(blob);
        // link.click();
        // URL.revokeObjectURL(link.href);
      });
    });


    //console.log(imageRef);
  };

  // const rotateHandler = (event: React.MouseEvent<HTMLButtonElement>) => {
  //   event.preventDefault();
  // };

  const textColor = { color: selectedColor};

  return (
    <>
      <form className={classes.form} onSubmit={onSubmitHandler}>
        <label htmlFor="imageUrl">Image URL</label>
        <br />
        <input
          ref={urlInputRef}
          id="imageUrl"
          type="text"
          placeholder="Please insert image URL to get started"
        ></input>
        <br />
        <button>Get Image</button>
      </form>

      <br />

      {url && (
        <div className={classes.memePreview} id="memePreview">
          <div id="container">
            {/* just try moving div up and down certain number of pixels, since now it goes outside of div */}

            <div className={classes.topText}>
              <h1 style={textColor}>{topText}</h1>
            </div>
            {/* <img
              className={classes.image}
              src={url}
              alt="your meme preview"
              crossOrigin="anonymous"
            /> */}

            <ReactPanZoom
              image={url}
              alt="your meme preview"
              className={classes.test}
            />

            <div className={classes.bottomText}>
              <h1 style={textColor}>{bottomText}</h1>
            </div>
          </div>
        </div>
      )}
      {!url && <h2>Please provide url for your meme</h2>}


      {/* <img src={url}/> */}

      <div className={classes.controls}>
        <label>Top Text</label>
        <input value={topText} id="top" onChange={textHandler}></input>

        <label>Bottom Text</label>
        <input value={bottomText} id="bottom" onChange={textHandler}></input>
      </div>

      <div>
      <HexColorPicker color={selectedColor} onChange={setSelectedColor} />
      </div>

      <div>
        <button onClick={saveHandler}>Save the Meme</button>
      </div>
    </>
  );
}

export default ImageDisplay;

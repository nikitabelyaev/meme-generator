import React, { useRef, useState } from "react";
import classes from "./ImageDisplay.module.css";
//import domtoimage from "dom-to-image-more";
import html2canvas from "html2canvas";
import FileSaver from "file-saver";

import ReactPanZoom from "react-image-pan-zoom-rotate";
import { HexColorPicker } from "react-colorful";

function ImageDisplay() {
  const [url, setUrl] = useState<string>("");
  const [topText, setTopText] = useState<string>("");
  const [bottomText, setBottomText] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<string>("#000");

  //https://api.slingacademy.com/public/sample-photos/3.jpeg

  const urlInputRef = useRef<HTMLInputElement>(null);

  const onSubmitHandler = async (event: React.FormEvent) => {
    event.preventDefault();

    const source = urlInputRef.current?.value;

    if (source && source.trim().length > 0) {
      const res = await fetch(urlInputRef.current?.value);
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

    html2canvas(document.getElementById("memePreview")!, {
      allowTaint: true,
    }).then((canvas) => {
      canvas.toBlob(function (blob: any) {
        FileSaver.saveAs(blob, "my_image.jpg");
      });
    });
  };

  const textColor = { color: selectedColor };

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

      <div className={classes.memeContainer}>
        {url && (
          <div className={classes.memePreview} id="memePreview">
            <div id="container">
              <div className={classes.topText}>
                <h1 style={textColor}>{topText}</h1>
              </div>

              <ReactPanZoom image={url} alt="your meme preview" />

              <div className={classes.bottomText}>
                <h1 style={textColor}>{bottomText}</h1>
              </div>
            </div>
          </div>
        )}
        {!url && <h2>Please provide url for your meme</h2>}

        <div className={classes.controlsContainer}>
          <div className={classes.controls}>
            <input
              value={topText}
              id="top"
              onChange={textHandler}
              placeholder="Top Text"
            ></input>

            <br />

            <input
              value={bottomText}
              id="bottom"
              onChange={textHandler}
              placeholder="Bottom Text"
            ></input>
          </div>

          <div>
            <HexColorPicker color={selectedColor} onChange={setSelectedColor} />
          </div>

          <div>
            <button onClick={saveHandler}>Save the Meme</button>
          </div>
        </div>
      </div>
    </>
  );
}

export default ImageDisplay;

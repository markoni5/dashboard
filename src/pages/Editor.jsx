import React from "react";
import {
  HtmlEditor,
  Image,
  Inject,
  Link,
  QuickToolbar,
  RichTextEditorComponent,
  Toolbar,
} from "@syncfusion/ej2-react-richtexteditor";

import { Header } from "../components";
import { EditorData } from "../data/dummy";

function Editor() {
  return (
    <div className="m-2 md:m-7 mt-20 p-2 md:p-10 dark:bg-secondary-dark-bg  bg-white rounded-3xl">
      <Header title="Editor" category="App" />
      <RichTextEditorComponent>
        <EditorData />
        <Inject services={[Image, Toolbar, HtmlEditor, Link, QuickToolbar]} />
      </RichTextEditorComponent>
    </div>
  );
}

export default Editor;

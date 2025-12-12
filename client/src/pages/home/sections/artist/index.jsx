import React from "react";

import ArtistContainer from "./artist-container.jsx";

const Artist = () => {
  return (
    <div className="flex flex-col container gap-3 items-start">
      <div className="title flex flex-col gap-3">
        <p className="h0">NGHỆ SĨ</p>
        <p className="body3 text-primary">ĐỘI NGŨ CHẤT LƯỢNG TỪ NHÀ DULA</p>
      </div>

      <ArtistContainer
        name={"DULA — Người sáng lập & Thợ xăm chính"}
        src={"/img/dula.png"}
        introduce={
          "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum."
        }
      />
      <ArtistContainer
        name={"DULA — Người sáng lập & Thợ xăm chính"}
        src={"/img/kazu.png"}
        introduce={
          "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum."
        }
        side={false}
      />
      <ArtistContainer
        name={"DULA — Người sáng lập & Thợ xăm chính"}
        src={"/img/rin.png"}
        introduce={
          "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum."
        }
      />
    </div>
  );
};

export default Artist;

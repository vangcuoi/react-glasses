import React, { Component } from "react";
import { Badge, Button } from "flowbite-react";
import glasses from "../dataGlasses.json";

const imageAssets = import.meta.glob("../glassesImage/*", {
  eager: true,
  import: "default",
  query: "?url",
});

const imageFor = (name) => imageAssets[`../glassesImage/${name}`];

class App extends Component {
  state = {
    selectedGlasses: null,
  };

  selectGlasses = (glassesItem) => {
    this.setState({ selectedGlasses: glassesItem });
  };

  clearSelection = () => {
    this.setState({ selectedGlasses: null });
  };

  render() {
    const { selectedGlasses } = this.state;

    return (
      <main className="min-h-screen px-4 pb-8 text-stone-800 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <header className="flex h-[76px] items-center justify-between border-b border-stone-200/80">
            <a
              className="flex items-center gap-2 text-sm font-bold tracking-[0.18em] text-stone-800 no-underline"
              href="#"
              aria-label="Trang chủ"
            >
              <span className="text-2xl leading-none text-plum-500" aria-hidden="true">
                ◉
              </span>
              LUMIÈRE
            </a>
            <span className="hidden text-[10px] font-bold tracking-[0.16em] text-stone-500 sm:block">
              TRẢI NGHIỆM THỬ KÍNH
            </span>
            <span className="max-w-32 text-right text-[11px] tracking-wide text-stone-500 sm:max-w-none">
              Tìm phong cách dành riêng cho bạn
            </span>
          </header>

          <section className="py-9 text-center sm:py-12" aria-labelledby="page-title">
            <p className="mb-2 text-[10px] font-bold tracking-[0.22em] text-plum-600">
              BỘ SƯU TẬP KÍNH MÁT
            </p>
            <h1
              id="page-title"
              className="mb-2 font-display text-4xl font-medium tracking-tight text-stone-800 sm:text-5xl"
            >
              Thử kính, chọn chất riêng.
            </h1>
            <p className="mx-auto max-w-lg text-sm leading-6 text-stone-500">
              Chọn một mẫu kính bên dưới để xem ngay trên gương mặt người mẫu.
            </p>
          </section>

          <section
            className="grid items-start gap-5 lg:grid-cols-[1.05fr_0.95fr]"
            aria-label="Khu vực thử kính"
          >
            <section className="rounded-2xl border border-white/80 bg-white/85 p-4 shadow-[0_18px_50px_rgba(58,42,49,0.08)] backdrop-blur sm:p-6">
              <div className="flex min-h-12 items-center justify-between gap-3">
                <div>
                  <p className="mb-1 text-[9px] font-bold tracking-[0.2em] text-plum-600">
                    GƯƠNG THỬ KÍNH
                  </p>
                  <h2 className="font-display text-2xl text-stone-800">Phong cách của bạn</h2>
                </div>
                {selectedGlasses && (
                  <Button
                    color="light"
                    size="xs"
                    className="!rounded-full !border-stone-200 !font-medium !text-stone-600 focus:!ring-plum-100"
                    onClick={this.clearSelection}
                  >
                    Bỏ kính
                  </Button>
                )}
              </div>

              <div className="relative mx-auto my-5 w-full max-w-[410px] overflow-hidden bg-stone-100 leading-none">
                <img
                  className="block h-auto w-full"
                  src={imageFor("model.jpg")}
                  alt="Người mẫu"
                />
                {selectedGlasses ? (
                  <img
                    key={selectedGlasses.id}
                    className="try-on-glasses absolute left-[15%] top-[24%] h-auto w-[70%] animate-[glasses-appear_180ms_ease-out]"
                    src={imageFor(`v${selectedGlasses.id}.png`)}
                    alt={selectedGlasses.name}
                  />
                ) : (
                  <span className="absolute left-1/2 top-[30%] w-max max-w-[90%] -translate-x-1/2 rounded-full border border-white/80 bg-white/85 px-3 py-2 text-[11px] leading-4 text-stone-600">
                    Chọn một mẫu kính để bắt đầu
                  </span>
                )}
                <span className="absolute bottom-3 right-3 rounded-sm bg-stone-900/70 px-2 py-1.5 text-[8px] font-semibold tracking-[0.15em] text-white">
                  VIRTUAL TRY-ON
                </span>
              </div>

              <div className="flex min-h-[70px] items-center justify-between gap-4 border-t border-stone-100 pt-4" aria-live="polite">
                {selectedGlasses ? (
                  <>
                    <div className="min-w-0">
                      <p className="mb-1 text-[8px] font-bold tracking-[0.16em] text-stone-400">
                        MẪU ĐANG THỬ
                      </p>
                      <h3 className="mb-1 text-sm font-bold text-stone-800">{selectedGlasses.name}</h3>
                      <p className="max-w-md text-[10px] leading-relaxed text-stone-500">
                        {selectedGlasses.desc.trim()}
                      </p>
                    </div>
                    <Badge color="purple" className="shrink-0 !bg-plum-50 !text-plum-700">
                      ${selectedGlasses.price}
                    </Badge>
                  </>
                ) : (
                  <p className="w-full text-center text-xs text-stone-400">
                    Kính bạn chọn sẽ được hiển thị tại đây.
                  </p>
                )}
              </div>
            </section>

            <section className="rounded-2xl border border-white/80 bg-white/85 p-4 shadow-[0_18px_50px_rgba(58,42,49,0.08)] backdrop-blur sm:p-6" aria-labelledby="collection-title">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="mb-1 text-[9px] font-bold tracking-[0.2em] text-plum-600">
                    CHỌN MẪU YÊU THÍCH
                  </p>
                  <h2 id="collection-title" className="font-display text-2xl text-stone-800">
                    Bộ sưu tập
                  </h2>
                </div>
                <Badge color="gray" className="!bg-stone-100 !text-[9px] !font-bold !tracking-wider !text-stone-500">
                  {glasses.length} MẪU
                </Badge>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-2.5 min-[440px]:grid-cols-2">
                {glasses.map((item) => {
                  const isSelected = selectedGlasses?.id === item.id;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-label={`Thử kính ${item.name}`}
                      aria-pressed={isSelected}
                      onClick={() => this.selectGlasses(item)}
                      className={`group relative flex min-w-0 items-center gap-2.5 rounded-lg border p-2 text-left transition duration-150 hover:-translate-y-0.5 hover:border-plum-200 focus:outline-none focus:ring-2 focus:ring-plum-100 ${
                        isSelected
                          ? "border-plum-500 bg-plum-50 shadow-sm"
                          : "border-stone-100 bg-white hover:bg-plum-50/40"
                      }`}
                    >
                      <span className="grid h-12 w-[62px] shrink-0 place-items-center overflow-hidden rounded bg-stone-50">
                        <img
                          className="h-full w-full object-contain"
                          src={imageFor(`g${item.id}.jpg`)}
                          alt=""
                        />
                      </span>
                      <span className="grid min-w-0 gap-1 pr-3">
                        <span className="truncate text-[9px] font-bold text-stone-700">
                          {item.name}
                        </span>
                        <span className="text-[10px] font-semibold text-plum-600">
                          ${item.price}
                        </span>
                      </span>
                      <span
                        className={`absolute right-2 top-1.5 text-[11px] text-plum-600 ${
                          isSelected ? "opacity-100" : "opacity-0"
                        }`}
                        aria-hidden="true"
                      >
                        ✓
                      </span>
                    </button>
                  );
                })}
              </div>

              <p className="mt-5 text-[10px] leading-relaxed text-stone-400">
                Nhấn vào một mẫu để thử. Bạn có thể đổi mẫu bất cứ lúc nào.
              </p>
            </section>
          </section>

          <footer className="flex justify-between gap-4 py-6 text-[8px] font-semibold tracking-[0.14em] text-stone-400">
            <span>THỬ KÍNH TRỰC TUYẾN</span>
            <span>Chọn kính · Thể hiện cá tính</span>
          </footer>
        </div>
      </main>
    );
  }
}

export default App;

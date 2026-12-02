import { Rnd } from 'react-rnd';
import type { ReactNode } from "react";
import {Howl} from 'howler';

type WindowProps = {
    title: string;
    children: ReactNode;
    onClose?: () => void;
    draggable?: boolean;
};

function Window({title, children, onClose, draggable=true}: WindowProps){
    const soundExit: Howl = new Howl({
        src: ["/sounds/02_window_close.mp3"],
        volume: 0.5,
        html5: true,
        preload: true
    });

    const content = (
            <div className="overflow-hidden rounded-xl border border-zinc-400 bg-white shadow-[0_5px_0_rgba(0,0,0,0.15)]">
                <div className="window-header flex h-13 items-center justify-between gap-2 border-b border-zinc-400 bg-zinc-800 px-6 text-xl text-stone-200">
                    {title}
                    {onClose && (
                        <button
                            type="button"
                            aria-label={`Close ${title} window`}
                            onClick={() => {
                                onClose();
                                soundExit.play();
                            }}
                            className="no-drag flex size-11 shrink-0 items-center justify-center font-mono text-xl text-white duration-100 hover:scale-110 active:scale-80 hover:text-red-500"
                        >
                            [x]
                        </button>
                    )}
                </div>
                {children}
            </div>
    )

    if (!draggable){
        return(
            <div className="mx-auto h-full w-full max-w-[800px]">
                {content}
            </div>
        )
    }

    return (
        <Rnd
            default={{
                x: 0,
                y: -200,
                width: "auto",
                height: "auto"
            }}
            maxWidth={960}
            bounds="window"
            dragHandleClassName="window-header"
            cancel=".no-drag"
            enableResizing={false}
        >
            {content}
        </Rnd>
    );
}

export default Window;

import {
    Card,
    CardContent,
} from "@/components/ui/card"
import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
} from "@/components/ui/tabs"
import {ImageIcon, Video, LayoutGrid, Upload, CheckCircle2} from "lucide-react"

import clsx from "clsx"
import {useRef, useState} from "react";

type Props = {
    from?: "modal" | "page"
    multiple?: boolean
    onSelect?: (items: number[]) => void
}

export default function GallerySection({
    from = "page",
    multiple = false,
    onSelect,
}: Props) {
    const [selected, setSelected] = useState<number[]>([])

    const toggleSelect = (id: number) => {
        let updated: number[]

        if (multiple) {
            updated = selected.includes(id)
                ? selected.filter((i) => i !== id)
                : [...selected, id]
        } else {
            updated = [id]
        }

        setSelected(updated)
        onSelect?.(updated)
    }

    return (
        <div className={clsx(from === "modal" && "max-h-full overflow-y-auto pr-2")}>
            <Tabs defaultValue="all" className="w-full space-y-6">

                <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="all">
                        <LayoutGrid className="w-4 h-4 mr-2" />
                        All
                    </TabsTrigger>
                    <TabsTrigger value="images">
                        <ImageIcon className="w-4 h-4 mr-2" />
                        Images
                    </TabsTrigger>
                    <TabsTrigger value="videos">
                        <Video className="w-4 h-4 mr-2" />
                        Videos
                    </TabsTrigger>
                    <TabsTrigger value="upload">
                        <Upload className="w-4 h-4 mr-2" />
                        Upload
                    </TabsTrigger>
                </TabsList>

                <TabsContent value="all">
                    <GalleryGrid
                        selected={selected}
                        toggleSelect={toggleSelect}
                    />
                </TabsContent>

                <TabsContent value="images">
                    <GalleryGrid
                        filter="image"
                        selected={selected}
                        toggleSelect={toggleSelect}
                    />
                </TabsContent>

                <TabsContent value="videos">
                    <GalleryGrid
                        filter="video"
                        selected={selected}
                        toggleSelect={toggleSelect}
                    />
                </TabsContent>

                <TabsContent value="upload">
                    <UploadSection />
                </TabsContent>

            </Tabs>
        </div>
    )
}

function GalleryGrid({
    filter,
    selected,
    toggleSelect,
}: {
    filter?: "image" | "video"
    selected: number[]
    toggleSelect: (id: number) => void
}) {
    const items = Array.from({ length: 8 })

    return (
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {items.map((_, index) => {
                const id = index + 1
                const isSelected = selected.includes(id)

                return (
                    <Card
                        key={id}
                        onClick={() => toggleSelect(id)}
                        className={clsx(
                            "cursor-pointer py-0! overflow-hidden transition-all border-2 relative group",
                            isSelected
                                ? "border-primary ring-2 ring-primary/20"
                                : "border-transparent hover:border-muted"
                        )}
                    >
                        {/* Media Preview */}
                        <div className="relative aspect-video bg-muted flex items-center justify-center overflow-hidden">

                            {filter === "video" ? (
                                <Video className="w-8 h-8 text-muted-foreground" />
                            ) : (
                                <ImageIcon className="w-8 h-8 text-muted-foreground" />
                            )}

                            {/* Overlay when selected */}
                            <div
                                className={clsx(
                                    "absolute inset-0 flex items-center justify-center transition-all",
                                    isSelected
                                        ? "bg-black/40 opacity-100"
                                        : "opacity-0 group-hover:bg-black/10 group-hover:opacity-100"
                                )}
                            >
                                {isSelected && (
                                    <CheckCircle2 className="w-10 h-10 text-white" />
                                )}
                            </div>

                            {/* Top-right check badge */}
                            {isSelected && (
                                <div className="absolute top-2 right-2 bg-primary text-white rounded-full p-1 shadow">
                                    <CheckCircle2 className="w-4 h-4" />
                                </div>
                            )}
                        </div>

                        <CardContent className="p-3">
                            <p className="text-sm font-medium">
                                Media {id}
                            </p>
                            <p className="text-xs text-muted-foreground">
                                1920x1080 • 2MB
                            </p>
                        </CardContent>
                    </Card>
                )
            })}
        </div>
    )
}

function UploadSection() {
    const inputRef = useRef<HTMLInputElement>(null)
    const [dragging, setDragging] = useState(false)

    const handleFiles = (files: FileList | null) => {
        if (!files) return
        console.log("Uploading:", files)
        // TODO: call your upload API here
    }

    return (
        <div
            onDragOver={(e) => {
                e.preventDefault()
                setDragging(true)
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => {
                e.preventDefault()
                setDragging(false)
                handleFiles(e.dataTransfer.files)
            }}
            onClick={() => inputRef.current?.click()}
            className={clsx(
                "flex flex-col items-center justify-center border-2 border-dashed rounded-xl p-12 cursor-pointer transition",
                dragging
                    ? "border-primary bg-primary/5"
                    : "border-muted hover:border-primary/50"
            )}
        >
            <Upload className="w-10 h-10 mb-4 text-muted-foreground" />

            <p className="text-sm font-medium">
                Drag & Drop files here
            </p>

            <p className="text-xs text-muted-foreground mt-1">
                or click to browse
            </p>

            <input
                ref={inputRef}
                type="file"
                multiple
                className="hidden"
                onChange={(e) => handleFiles(e.target.files)}
            />
        </div>
    )
}

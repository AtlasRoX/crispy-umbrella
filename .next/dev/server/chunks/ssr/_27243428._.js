module.exports = [
"[project]/components/video-player.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "VideoPlayer",
    ()=>VideoPlayer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_react-dom@19.2.0_react@19.2.0__react@19.2.0/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_react-dom@19.2.0_react@19.2.0__react@19.2.0/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.454.0_react@19.2.0/node_modules/lucide-react/dist/esm/icons/play.js [app-ssr] (ecmascript) <export default as Play>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pause$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Pause$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.454.0_react@19.2.0/node_modules/lucide-react/dist/esm/icons/pause.js [app-ssr] (ecmascript) <export default as Pause>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.454.0_react@19.2.0/node_modules/lucide-react/dist/esm/icons/rotate-ccw.js [app-ssr] (ecmascript) <export default as RotateCcw>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$video$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Video$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.454.0_react@19.2.0/node_modules/lucide-react/dist/esm/icons/video.js [app-ssr] (ecmascript) <export default as Video>");
"use client";
;
;
;
function VideoPlayer({ video }) {
    const [currentSegment, setCurrentSegment] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [isPlaying, setIsPlaying] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [continuousPlay, setContinuousPlay] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const playerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const intervalRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        // Load YouTube IFrame API
        const tag = document.createElement("script");
        tag.src = "https://www.youtube.com/iframe_api";
        const firstScriptTag = document.getElementsByTagName("script")[0];
        firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);
        // @ts-ignore
        window.onYouTubeIframeAPIReady = ()=>{
            // @ts-ignore
            playerRef.current = new window.YT.Player(`player-${video.youtubeId}`, {
                videoId: video.youtubeId,
                playerVars: {
                    start: video.timestamps[0].start
                },
                events: {
                    onStateChange: onPlayerStateChange
                }
            });
        };
        return ()=>{
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, []);
    const onPlayerStateChange = (event)=>{
        if (event.data === 1) {
            // Playing
            setIsPlaying(true);
            startTimeCheck();
        } else {
            setIsPlaying(false);
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        }
    };
    const startTimeCheck = ()=>{
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
        }
        intervalRef.current = setInterval(()=>{
            if (playerRef.current && playerRef.current.getCurrentTime) {
                const currentTime = playerRef.current.getCurrentTime();
                const segment = video.timestamps[currentSegment];
                // Only pause at segment end if continuous play is disabled
                if (!continuousPlay && currentTime >= segment.end) {
                    playerRef.current.pauseVideo();
                    setIsPlaying(false);
                    if (intervalRef.current) {
                        clearInterval(intervalRef.current);
                    }
                }
            }
        }, 500);
    };
    const playSegment = (index)=>{
        setCurrentSegment(index);
        const segment = video.timestamps[index];
        if (playerRef.current && playerRef.current.seekTo) {
            playerRef.current.seekTo(segment.start);
            playerRef.current.playVideo();
        }
    };
    const togglePlayPause = ()=>{
        if (playerRef.current) {
            if (isPlaying) {
                playerRef.current.pauseVideo();
            } else {
                playerRef.current.playVideo();
            }
        }
    };
    const restartSegment = ()=>{
        const segment = video.timestamps[currentSegment];
        if (playerRef.current && playerRef.current.seekTo) {
            playerRef.current.seekTo(segment.start);
            playerRef.current.playVideo();
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-5",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "p-2.5 rounded-xl bg-gradient-to-br from-primary/10 to-accent-purple/10",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$video$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Video$3e$__["Video"], {
                            className: "w-5 h-5 text-primary"
                        }, void 0, false, {
                            fileName: "[project]/components/video-player.tsx",
                            lineNumber: 113,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/video-player.tsx",
                        lineNumber: 112,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                        className: "font-bold text-lg text-foreground tracking-tight",
                        children: "Video Tutorial"
                    }, void 0, false, {
                        fileName: "[project]/components/video-player.tsx",
                        lineNumber: 115,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/video-player.tsx",
                lineNumber: 111,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative aspect-video bg-muted rounded-2xl overflow-hidden border-2 border-border/50 shadow-premium",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    id: `player-${video.youtubeId}`,
                    className: "w-full h-full"
                }, void 0, false, {
                    fileName: "[project]/components/video-player.tsx",
                    lineNumber: 119,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/video-player.tsx",
                lineNumber: 118,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-3 flex-wrap",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: togglePlayPause,
                        className: "px-5 py-2.5 bg-gradient-to-r from-primary to-accent-purple text-white rounded-xl hover:shadow-glow-primary transition-all duration-300 flex items-center gap-2 font-semibold text-sm shadow-md hover:scale-105",
                        children: [
                            isPlaying ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pause$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Pause$3e$__["Pause"], {
                                className: "w-4 h-4"
                            }, void 0, false, {
                                fileName: "[project]/components/video-player.tsx",
                                lineNumber: 127,
                                columnNumber: 24
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__["Play"], {
                                className: "w-4 h-4"
                            }, void 0, false, {
                                fileName: "[project]/components/video-player.tsx",
                                lineNumber: 127,
                                columnNumber: 56
                            }, this),
                            isPlaying ? "Pause" : "Play"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/video-player.tsx",
                        lineNumber: 123,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: restartSegment,
                        className: "px-5 py-2.5 bg-muted hover:bg-muted/80 text-foreground rounded-xl transition-all duration-300 flex items-center gap-2 font-semibold text-sm border border-border/50 hover:border-primary/30 hover:scale-105",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__["RotateCcw"], {
                                className: "w-4 h-4"
                            }, void 0, false, {
                                fileName: "[project]/components/video-player.tsx",
                                lineNumber: 134,
                                columnNumber: 11
                            }, this),
                            "Restart Segment"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/video-player.tsx",
                        lineNumber: 130,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>setContinuousPlay(!continuousPlay),
                        className: `px-5 py-2.5 rounded-xl transition-all duration-300 flex items-center gap-2 font-semibold text-sm border hover:scale-105 ${continuousPlay ? "bg-gradient-to-r from-primary/10 to-accent-purple/10 border-primary/40 text-primary shadow-md" : "bg-muted hover:bg-muted/80 text-foreground border-border/50 hover:border-primary/30"}`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$video$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Video$3e$__["Video"], {
                                className: "w-4 h-4"
                            }, void 0, false, {
                                fileName: "[project]/components/video-player.tsx",
                                lineNumber: 144,
                                columnNumber: 11
                            }, this),
                            continuousPlay ? "Continuous Play ON" : "Segment Mode"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/video-player.tsx",
                        lineNumber: 137,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/video-player.tsx",
                lineNumber: 122,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h5", {
                        className: "text-sm font-bold text-foreground uppercase tracking-widest flex items-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "w-1 h-4 bg-gradient-to-b from-primary to-accent-purple rounded-full"
                            }, void 0, false, {
                                fileName: "[project]/components/video-player.tsx",
                                lineNumber: 151,
                                columnNumber: 11
                            }, this),
                            "Video Segments"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/video-player.tsx",
                        lineNumber: 150,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-2.5",
                        children: video.timestamps.map((timestamp, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>playSegment(i),
                                className: `w-full text-left p-4 rounded-xl transition-all duration-300 border ${i === currentSegment ? "bg-gradient-to-r from-primary/10 to-accent-purple/10 border-primary/40 shadow-md" : "bg-card hover:bg-muted/50 border-border/50 hover:border-primary/20 hover:shadow-sm"}`,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-start justify-between gap-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex-1",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center gap-2 mb-1.5",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-xs font-bold text-primary bg-primary/10 px-2.5 py-1 rounded-lg",
                                                        children: [
                                                            formatTime(timestamp.start),
                                                            " - ",
                                                            formatTime(timestamp.end)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/video-player.tsx",
                                                        lineNumber: 167,
                                                        columnNumber: 21
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/components/video-player.tsx",
                                                    lineNumber: 166,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h6", {
                                                    className: "text-sm font-bold text-foreground mb-1.5",
                                                    children: timestamp.label
                                                }, void 0, false, {
                                                    fileName: "[project]/components/video-player.tsx",
                                                    lineNumber: 171,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-xs text-muted-foreground leading-relaxed",
                                                    children: timestamp.description
                                                }, void 0, false, {
                                                    fileName: "[project]/components/video-player.tsx",
                                                    lineNumber: 172,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/video-player.tsx",
                                            lineNumber: 165,
                                            columnNumber: 17
                                        }, this),
                                        i === currentSegment && isPlaying && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex-shrink-0",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "relative",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "absolute inset-0 w-2.5 h-2.5 bg-primary rounded-full blur-sm animate-pulse"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/video-player.tsx",
                                                        lineNumber: 177,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "relative w-2.5 h-2.5 bg-primary rounded-full shadow-glow-primary"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/video-player.tsx",
                                                        lineNumber: 178,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/video-player.tsx",
                                                lineNumber: 176,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/components/video-player.tsx",
                                            lineNumber: 175,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/video-player.tsx",
                                    lineNumber: 164,
                                    columnNumber: 15
                                }, this)
                            }, i, false, {
                                fileName: "[project]/components/video-player.tsx",
                                lineNumber: 156,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/components/video-player.tsx",
                        lineNumber: 154,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/video-player.tsx",
                lineNumber: 149,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/video-player.tsx",
        lineNumber: 110,
        columnNumber: 5
    }, this);
}
function formatTime(seconds) {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor(seconds % 3600 / 60);
    const secs = Math.floor(seconds % 60);
    if (hours > 0) {
        return `${hours}:${minutes.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
    }
    return `${minutes}:${secs.toString().padStart(2, "0")}`;
}
}),
"[project]/components/notes-section.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "NotesSection",
    ()=>NotesSection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_react-dom@19.2.0_react@19.2.0__react@19.2.0/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_react-dom@19.2.0_react@19.2.0__react@19.2.0/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sticky$2d$note$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__StickyNote$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.454.0_react@19.2.0/node_modules/lucide-react/dist/esm/icons/sticky-note.js [app-ssr] (ecmascript) <export default as StickyNote>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$save$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Save$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.454.0_react@19.2.0/node_modules/lucide-react/dist/esm/icons/save.js [app-ssr] (ecmascript) <export default as Save>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.454.0_react@19.2.0/node_modules/lucide-react/dist/esm/icons/check.js [app-ssr] (ecmascript) <export default as Check>");
"use client";
;
;
;
function NotesSection({ day, onUpdate }) {
    const [notes, setNotes] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(day.notes);
    const [summary, setSummary] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(day.endOfDaySummaryTemplate);
    const [saved, setSaved] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const saveNotes = ()=>{
        onUpdate({
            ...day,
            notes,
            endOfDaySummaryTemplate: summary
        });
        setSaved(true);
        setTimeout(()=>setSaved(false), 2000);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-5 p-6 rounded-2xl bg-gradient-to-br from-muted/30 to-muted/50 border border-border/50",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "p-2.5 rounded-xl bg-gradient-to-br from-accent/10 to-amber-500/10",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sticky$2d$note$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__StickyNote$3e$__["StickyNote"], {
                            className: "w-5 h-5 text-accent"
                        }, void 0, false, {
                            fileName: "[project]/components/notes-section.tsx",
                            lineNumber: 31,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/notes-section.tsx",
                        lineNumber: 30,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                        className: "font-bold text-lg text-foreground tracking-tight",
                        children: "Your Notes"
                    }, void 0, false, {
                        fileName: "[project]/components/notes-section.tsx",
                        lineNumber: 33,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/notes-section.tsx",
                lineNumber: 29,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "block text-sm font-bold text-foreground mb-2 uppercase tracking-wide",
                                children: "Personal Notes"
                            }, void 0, false, {
                                fileName: "[project]/components/notes-section.tsx",
                                lineNumber: 38,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                value: notes,
                                onChange: (e)=>setNotes(e.target.value),
                                placeholder: "Take notes as you learn...",
                                className: "w-full min-h-[120px] p-4 rounded-xl border-2 border-border/50 bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all placeholder:text-muted-foreground/60 shadow-sm"
                            }, void 0, false, {
                                fileName: "[project]/components/notes-section.tsx",
                                lineNumber: 39,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/notes-section.tsx",
                        lineNumber: 37,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "block text-sm font-bold text-foreground mb-2 uppercase tracking-wide",
                                children: "What did you achieve today?"
                            }, void 0, false, {
                                fileName: "[project]/components/notes-section.tsx",
                                lineNumber: 48,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                value: summary.achievements,
                                onChange: (e)=>setSummary({
                                        ...summary,
                                        achievements: e.target.value
                                    }),
                                placeholder: "List your achievements...",
                                className: "w-full min-h-[80px] p-4 rounded-xl border-2 border-border/50 bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all placeholder:text-muted-foreground/60 shadow-sm"
                            }, void 0, false, {
                                fileName: "[project]/components/notes-section.tsx",
                                lineNumber: 51,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/notes-section.tsx",
                        lineNumber: 47,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "block text-sm font-bold text-foreground mb-2 uppercase tracking-wide",
                                children: "What challenges did you face?"
                            }, void 0, false, {
                                fileName: "[project]/components/notes-section.tsx",
                                lineNumber: 60,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                value: summary.struggles,
                                onChange: (e)=>setSummary({
                                        ...summary,
                                        struggles: e.target.value
                                    }),
                                placeholder: "Reflect on your struggles...",
                                className: "w-full min-h-[80px] p-4 rounded-xl border-2 border-border/50 bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all placeholder:text-muted-foreground/60 shadow-sm"
                            }, void 0, false, {
                                fileName: "[project]/components/notes-section.tsx",
                                lineNumber: 63,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/notes-section.tsx",
                        lineNumber: 59,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "block text-sm font-bold text-foreground mb-2 uppercase tracking-wide",
                                children: "Tomorrow's plan?"
                            }, void 0, false, {
                                fileName: "[project]/components/notes-section.tsx",
                                lineNumber: 72,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                value: summary.tomorrowPlan,
                                onChange: (e)=>setSummary({
                                        ...summary,
                                        tomorrowPlan: e.target.value
                                    }),
                                placeholder: "Set your goals for tomorrow...",
                                className: "w-full min-h-[80px] p-4 rounded-xl border-2 border-border/50 bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all placeholder:text-muted-foreground/60 shadow-sm"
                            }, void 0, false, {
                                fileName: "[project]/components/notes-section.tsx",
                                lineNumber: 75,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/notes-section.tsx",
                        lineNumber: 71,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: saveNotes,
                        className: `px-6 py-3 rounded-xl transition-all duration-300 flex items-center gap-2 font-bold text-sm shadow-md hover:scale-105 ${saved ? "bg-gradient-to-r from-accent-emerald to-accent-teal text-white shadow-glow-primary" : "bg-gradient-to-r from-primary to-accent-purple text-white hover:shadow-glow-primary"}`,
                        children: saved ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                    className: "w-4 h-4"
                                }, void 0, false, {
                                    fileName: "[project]/components/notes-section.tsx",
                                    lineNumber: 93,
                                    columnNumber: 15
                                }, this),
                                "Saved!"
                            ]
                        }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$save$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Save$3e$__["Save"], {
                                    className: "w-4 h-4"
                                }, void 0, false, {
                                    fileName: "[project]/components/notes-section.tsx",
                                    lineNumber: 98,
                                    columnNumber: 15
                                }, this),
                                "Save Notes"
                            ]
                        }, void 0, true)
                    }, void 0, false, {
                        fileName: "[project]/components/notes-section.tsx",
                        lineNumber: 83,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/notes-section.tsx",
                lineNumber: 36,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/notes-section.tsx",
        lineNumber: 28,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/day-accordion.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DayAccordion",
    ()=>DayAccordion
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_react-dom@19.2.0_react@19.2.0__react@19.2.0/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_react-dom@19.2.0_react@19.2.0__react@19.2.0/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.454.0_react@19.2.0/node_modules/lucide-react/dist/esm/icons/chevron-down.js [app-ssr] (ecmascript) <export default as ChevronDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.454.0_react@19.2.0/node_modules/lucide-react/dist/esm/icons/circle-check.js [app-ssr] (ecmascript) <export default as CheckCircle2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Circle$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.454.0_react@19.2.0/node_modules/lucide-react/dist/esm/icons/circle.js [app-ssr] (ecmascript) <export default as Circle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$award$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Award$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.454.0_react@19.2.0/node_modules/lucide-react/dist/esm/icons/award.js [app-ssr] (ecmascript) <export default as Award>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Calendar$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.454.0_react@19.2.0/node_modules/lucide-react/dist/esm/icons/calendar.js [app-ssr] (ecmascript) <export default as Calendar>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$target$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Target$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.454.0_react@19.2.0/node_modules/lucide-react/dist/esm/icons/target.js [app-ssr] (ecmascript) <export default as Target>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$code$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Code$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.454.0_react@19.2.0/node_modules/lucide-react/dist/esm/icons/code.js [app-ssr] (ecmascript) <export default as Code>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.454.0_react@19.2.0/node_modules/lucide-react/dist/esm/icons/book-open.js [app-ssr] (ecmascript) <export default as BookOpen>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lightbulb$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Lightbulb$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.454.0_react@19.2.0/node_modules/lucide-react/dist/esm/icons/lightbulb.js [app-ssr] (ecmascript) <export default as Lightbulb>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$folder$2d$tree$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FolderTree$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.454.0_react@19.2.0/node_modules/lucide-react/dist/esm/icons/folder-tree.js [app-ssr] (ecmascript) <export default as FolderTree>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bug$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Bug$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.454.0_react@19.2.0/node_modules/lucide-react/dist/esm/icons/bug.js [app-ssr] (ecmascript) <export default as Bug>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.454.0_react@19.2.0/node_modules/lucide-react/dist/esm/icons/circle-alert.js [app-ssr] (ecmascript) <export default as AlertCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$video$2d$player$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/video-player.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$notes$2d$section$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/notes-section.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
function DayAccordion({ day, onUpdate }) {
    const [isOpen, setIsOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const toggleComplete = ()=>{
        onUpdate({
            ...day,
            completed: !day.completed
        });
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "group bg-card rounded-2xl border border-border overflow-hidden shadow-premium hover:shadow-premium-hover transition-all duration-300",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: ()=>setIsOpen(!isOpen),
                className: "w-full px-8 py-6 flex items-center justify-between hover:bg-gradient-to-r hover:from-primary/5 hover:to-accent-purple/5 transition-all duration-200",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                onClick: (e)=>{
                                    e.stopPropagation();
                                    toggleComplete();
                                },
                                className: "flex-shrink-0 transition-transform hover:scale-110 cursor-pointer",
                                children: day.completed ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                                    className: "w-7 h-7 text-primary drop-shadow-sm"
                                }, void 0, false, {
                                    fileName: "[project]/components/day-accordion.tsx",
                                    lineNumber: 39,
                                    columnNumber: 15
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Circle$3e$__["Circle"], {
                                    className: "w-7 h-7 text-muted-foreground hover:text-primary transition-colors"
                                }, void 0, false, {
                                    fileName: "[project]/components/day-accordion.tsx",
                                    lineNumber: 41,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/day-accordion.tsx",
                                lineNumber: 31,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-left",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-3",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-sm font-semibold text-primary uppercase tracking-wider",
                                                children: [
                                                    "Day ",
                                                    day.dayNumber
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/day-accordion.tsx",
                                                lineNumber: 46,
                                                columnNumber: 15
                                            }, this),
                                            day.badge && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-accent/20 to-amber-500/20 border border-accent/30 text-accent text-xs font-bold uppercase tracking-wide shadow-sm",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$award$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Award$3e$__["Award"], {
                                                        className: "w-3.5 h-3.5"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/day-accordion.tsx",
                                                        lineNumber: 49,
                                                        columnNumber: 19
                                                    }, this),
                                                    day.badge
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/day-accordion.tsx",
                                                lineNumber: 48,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/day-accordion.tsx",
                                        lineNumber: 45,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "text-xl font-bold text-foreground mt-2 group-hover:text-primary transition-colors",
                                        children: day.title
                                    }, void 0, false, {
                                        fileName: "[project]/components/day-accordion.tsx",
                                        lineNumber: 54,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/day-accordion.tsx",
                                lineNumber: 44,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/day-accordion.tsx",
                        lineNumber: 30,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                        className: `w-6 h-6 text-muted-foreground transition-all duration-300 ${isOpen ? "rotate-180 text-primary" : "group-hover:text-primary"}`
                    }, void 0, false, {
                        fileName: "[project]/components/day-accordion.tsx",
                        lineNumber: 59,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/day-accordion.tsx",
                lineNumber: 26,
                columnNumber: 7
            }, this),
            isOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "px-8 pb-8 space-y-8 animate-in fade-in slide-in-from-top-2 duration-300",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$video$2d$player$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["VideoPlayer"], {
                        video: day.video
                    }, void 0, false, {
                        fileName: "[project]/components/day-accordion.tsx",
                        lineNumber: 68,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Section, {
                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Calendar$3e$__["Calendar"], {
                            className: "w-5 h-5"
                        }, void 0, false, {
                            fileName: "[project]/components/day-accordion.tsx",
                            lineNumber: 71,
                            columnNumber: 26
                        }, void 0),
                        title: "Daily Schedule",
                        iconColor: "text-primary",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-3",
                            children: day.schedule.map((item, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-start gap-4 p-4 rounded-xl bg-gradient-to-r from-primary/5 to-accent-purple/5 border border-primary/10 hover:border-primary/20 transition-colors",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-sm font-bold text-primary min-w-[110px] bg-primary/10 px-3 py-1.5 rounded-lg",
                                            children: [
                                                item.start,
                                                " - ",
                                                item.end
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/day-accordion.tsx",
                                            lineNumber: 78,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-sm font-medium text-foreground",
                                            children: item.title
                                        }, void 0, false, {
                                            fileName: "[project]/components/day-accordion.tsx",
                                            lineNumber: 81,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, i, true, {
                                    fileName: "[project]/components/day-accordion.tsx",
                                    lineNumber: 74,
                                    columnNumber: 17
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/components/day-accordion.tsx",
                            lineNumber: 72,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/day-accordion.tsx",
                        lineNumber: 71,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid sm:grid-cols-2 gap-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Section, {
                                icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$target$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Target$3e$__["Target"], {
                                    className: "w-5 h-5"
                                }, void 0, false, {
                                    fileName: "[project]/components/day-accordion.tsx",
                                    lineNumber: 89,
                                    columnNumber: 28
                                }, void 0),
                                title: "Topics Covered",
                                iconColor: "text-accent-teal",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                    className: "space-y-2.5",
                                    children: day.topics.map((topic, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            className: "text-sm text-foreground flex items-start gap-3 group/item",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-accent-teal mt-1 text-lg group-hover/item:scale-125 transition-transform",
                                                    children: "•"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/day-accordion.tsx",
                                                    lineNumber: 93,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "leading-relaxed",
                                                    children: topic
                                                }, void 0, false, {
                                                    fileName: "[project]/components/day-accordion.tsx",
                                                    lineNumber: 96,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, i, true, {
                                            fileName: "[project]/components/day-accordion.tsx",
                                            lineNumber: 92,
                                            columnNumber: 19
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/components/day-accordion.tsx",
                                    lineNumber: 90,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/day-accordion.tsx",
                                lineNumber: 89,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Section, {
                                icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$award$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Award$3e$__["Award"], {
                                    className: "w-5 h-5"
                                }, void 0, false, {
                                    fileName: "[project]/components/day-accordion.tsx",
                                    lineNumber: 102,
                                    columnNumber: 28
                                }, void 0),
                                title: "Milestones",
                                iconColor: "text-accent",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                    className: "space-y-2.5",
                                    children: day.milestones.map((milestone, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            className: "text-sm text-foreground flex items-start gap-3",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                                                    className: "w-5 h-5 text-accent mt-0.5 flex-shrink-0"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/day-accordion.tsx",
                                                    lineNumber: 106,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "leading-relaxed",
                                                    children: milestone
                                                }, void 0, false, {
                                                    fileName: "[project]/components/day-accordion.tsx",
                                                    lineNumber: 107,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, i, true, {
                                            fileName: "[project]/components/day-accordion.tsx",
                                            lineNumber: 105,
                                            columnNumber: 19
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/components/day-accordion.tsx",
                                    lineNumber: 103,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/day-accordion.tsx",
                                lineNumber: 102,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/day-accordion.tsx",
                        lineNumber: 88,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Section, {
                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$code$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Code$3e$__["Code"], {
                            className: "w-5 h-5"
                        }, void 0, false, {
                            fileName: "[project]/components/day-accordion.tsx",
                            lineNumber: 115,
                            columnNumber: 26
                        }, void 0),
                        title: "Main Project",
                        iconColor: "text-accent-purple",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-5",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "p-5 rounded-xl bg-gradient-to-br from-accent-purple/10 to-primary/10 border border-accent-purple/20",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                            className: "font-bold text-lg text-foreground mb-2",
                                            children: day.mainProject.title
                                        }, void 0, false, {
                                            fileName: "[project]/components/day-accordion.tsx",
                                            lineNumber: 118,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-sm text-muted-foreground leading-relaxed",
                                            children: day.mainProject.description
                                        }, void 0, false, {
                                            fileName: "[project]/components/day-accordion.tsx",
                                            lineNumber: 119,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/day-accordion.tsx",
                                    lineNumber: 117,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h5", {
                                            className: "text-sm font-bold text-foreground mb-3 uppercase tracking-wide",
                                            children: "Steps:"
                                        }, void 0, false, {
                                            fileName: "[project]/components/day-accordion.tsx",
                                            lineNumber: 122,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                                            className: "space-y-3",
                                            children: day.mainProject.steps.map((step, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                    className: "text-sm text-foreground flex gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-primary font-bold min-w-[28px] h-7 w-7 rounded-full bg-primary/10 flex items-center justify-center",
                                                            children: i + 1
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/day-accordion.tsx",
                                                            lineNumber: 129,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "leading-relaxed",
                                                            children: step
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/day-accordion.tsx",
                                                            lineNumber: 132,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, i, true, {
                                                    fileName: "[project]/components/day-accordion.tsx",
                                                    lineNumber: 125,
                                                    columnNumber: 21
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/components/day-accordion.tsx",
                                            lineNumber: 123,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/day-accordion.tsx",
                                    lineNumber: 121,
                                    columnNumber: 15
                                }, this),
                                day.mainProject.codeSamples && day.mainProject.codeSamples.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h5", {
                                            className: "text-sm font-bold text-foreground mb-3 uppercase tracking-wide",
                                            children: "Code Samples:"
                                        }, void 0, false, {
                                            fileName: "[project]/components/day-accordion.tsx",
                                            lineNumber: 139,
                                            columnNumber: 19
                                        }, this),
                                        day.mainProject.codeSamples.map((sample, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("pre", {
                                                className: "bg-muted/50 border border-border p-5 rounded-xl overflow-x-auto text-xs font-mono shadow-inner",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                                    children: sample.code
                                                }, void 0, false, {
                                                    fileName: "[project]/components/day-accordion.tsx",
                                                    lineNumber: 145,
                                                    columnNumber: 23
                                                }, this)
                                            }, i, false, {
                                                fileName: "[project]/components/day-accordion.tsx",
                                                lineNumber: 141,
                                                columnNumber: 21
                                            }, this))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/day-accordion.tsx",
                                    lineNumber: 138,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/day-accordion.tsx",
                            lineNumber: 116,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/day-accordion.tsx",
                        lineNumber: 115,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Section, {
                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lightbulb$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Lightbulb$3e$__["Lightbulb"], {
                            className: "w-5 h-5"
                        }, void 0, false, {
                            fileName: "[project]/components/day-accordion.tsx",
                            lineNumber: 154,
                            columnNumber: 26
                        }, void 0),
                        title: "Micro Project",
                        iconColor: "text-accent",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-3 p-5 rounded-xl bg-gradient-to-br from-accent/10 to-amber-500/10 border border-accent/20",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center justify-between",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                            className: "font-bold text-foreground",
                                            children: day.microProject.title
                                        }, void 0, false, {
                                            fileName: "[project]/components/day-accordion.tsx",
                                            lineNumber: 157,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-xs font-bold text-accent bg-accent/20 px-3 py-1 rounded-full",
                                            children: [
                                                day.microProject.durationMin,
                                                " mins"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/day-accordion.tsx",
                                            lineNumber: 158,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/day-accordion.tsx",
                                    lineNumber: 156,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                    className: "space-y-2",
                                    children: day.microProject.steps.map((step, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            className: "text-sm text-foreground flex gap-3",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-accent font-bold",
                                                    children: "→"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/day-accordion.tsx",
                                                    lineNumber: 165,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "leading-relaxed",
                                                    children: step
                                                }, void 0, false, {
                                                    fileName: "[project]/components/day-accordion.tsx",
                                                    lineNumber: 166,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, i, true, {
                                            fileName: "[project]/components/day-accordion.tsx",
                                            lineNumber: 164,
                                            columnNumber: 19
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/components/day-accordion.tsx",
                                    lineNumber: 162,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/day-accordion.tsx",
                            lineNumber: 155,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/day-accordion.tsx",
                        lineNumber: 154,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Section, {
                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__["BookOpen"], {
                            className: "w-5 h-5"
                        }, void 0, false, {
                            fileName: "[project]/components/day-accordion.tsx",
                            lineNumber: 174,
                            columnNumber: 26
                        }, void 0),
                        title: "Documentation Study",
                        iconColor: "text-accent-teal",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h5", {
                                            className: "text-sm font-bold text-foreground mb-3 uppercase tracking-wide",
                                            children: "Resources:"
                                        }, void 0, false, {
                                            fileName: "[project]/components/day-accordion.tsx",
                                            lineNumber: 177,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                            className: "space-y-2",
                                            children: day.documentationStudy.resources.map((resource, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                        href: resource,
                                                        target: "_blank",
                                                        rel: "noopener noreferrer",
                                                        className: "text-sm text-primary hover:text-accent-purple font-medium underline decoration-primary/30 hover:decoration-accent-purple transition-colors",
                                                        children: resource
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/day-accordion.tsx",
                                                        lineNumber: 181,
                                                        columnNumber: 23
                                                    }, this)
                                                }, i, false, {
                                                    fileName: "[project]/components/day-accordion.tsx",
                                                    lineNumber: 180,
                                                    columnNumber: 21
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/components/day-accordion.tsx",
                                            lineNumber: 178,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/day-accordion.tsx",
                                    lineNumber: 176,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h5", {
                                            className: "text-sm font-bold text-foreground mb-3 uppercase tracking-wide",
                                            children: "Focus Points:"
                                        }, void 0, false, {
                                            fileName: "[project]/components/day-accordion.tsx",
                                            lineNumber: 194,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                            className: "space-y-2",
                                            children: day.documentationStudy.focusPoints.map((point, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                    className: "text-sm text-muted-foreground leading-relaxed",
                                                    children: [
                                                        "• ",
                                                        point
                                                    ]
                                                }, i, true, {
                                                    fileName: "[project]/components/day-accordion.tsx",
                                                    lineNumber: 197,
                                                    columnNumber: 21
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/components/day-accordion.tsx",
                                            lineNumber: 195,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/day-accordion.tsx",
                                    lineNumber: 193,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/day-accordion.tsx",
                            lineNumber: 175,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/day-accordion.tsx",
                        lineNumber: 174,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Section, {
                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$target$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Target$3e$__["Target"], {
                            className: "w-5 h-5"
                        }, void 0, false, {
                            fileName: "[project]/components/day-accordion.tsx",
                            lineNumber: 207,
                            columnNumber: 26
                        }, void 0),
                        title: "Practice & Debugging",
                        iconColor: "text-primary",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid sm:grid-cols-2 gap-5",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "p-5 rounded-xl bg-primary/5 border border-primary/20",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h5", {
                                            className: "text-sm font-bold text-foreground mb-3 uppercase tracking-wide",
                                            children: "Exercises:"
                                        }, void 0, false, {
                                            fileName: "[project]/components/day-accordion.tsx",
                                            lineNumber: 210,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                            className: "space-y-2",
                                            children: day.practice.exercises.map((exercise, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                    className: "text-sm text-foreground leading-relaxed",
                                                    children: [
                                                        "• ",
                                                        exercise
                                                    ]
                                                }, i, true, {
                                                    fileName: "[project]/components/day-accordion.tsx",
                                                    lineNumber: 213,
                                                    columnNumber: 21
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/components/day-accordion.tsx",
                                            lineNumber: 211,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/day-accordion.tsx",
                                    lineNumber: 209,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "p-5 rounded-xl bg-accent/5 border border-accent/20",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h5", {
                                            className: "text-sm font-bold text-foreground mb-3 uppercase tracking-wide",
                                            children: "Debugging Challenges:"
                                        }, void 0, false, {
                                            fileName: "[project]/components/day-accordion.tsx",
                                            lineNumber: 220,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                            className: "space-y-2",
                                            children: day.practice.debugging.map((challenge, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                    className: "text-sm text-foreground leading-relaxed",
                                                    children: [
                                                        "• ",
                                                        challenge
                                                    ]
                                                }, i, true, {
                                                    fileName: "[project]/components/day-accordion.tsx",
                                                    lineNumber: 225,
                                                    columnNumber: 21
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/components/day-accordion.tsx",
                                            lineNumber: 223,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/day-accordion.tsx",
                                    lineNumber: 219,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/day-accordion.tsx",
                            lineNumber: 208,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/day-accordion.tsx",
                        lineNumber: 207,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative overflow-hidden rounded-2xl p-6 bg-gradient-to-r from-primary/10 via-accent-purple/10 to-accent/10 border-2 border-primary/20 shadow-lg",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-primary via-accent-purple to-accent"
                            }, void 0, false, {
                                fileName: "[project]/components/day-accordion.tsx",
                                lineNumber: 236,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-base text-foreground italic font-medium leading-relaxed pl-4",
                                children: [
                                    "“",
                                    day.motivation,
                                    "”"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/day-accordion.tsx",
                                lineNumber: 237,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/day-accordion.tsx",
                        lineNumber: 235,
                        columnNumber: 11
                    }, this),
                    day.selfTestQuestions && day.selfTestQuestions.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Section, {
                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$target$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Target$3e$__["Target"], {
                            className: "w-5 h-5"
                        }, void 0, false, {
                            fileName: "[project]/components/day-accordion.tsx",
                            lineNumber: 244,
                            columnNumber: 28
                        }, void 0),
                        title: "Self-Test Questions",
                        iconColor: "text-accent-purple",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-4",
                            children: day.selfTestQuestions.map((q, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SelfTestQuestion, {
                                    question: q.question,
                                    answer: q.answer
                                }, i, false, {
                                    fileName: "[project]/components/day-accordion.tsx",
                                    lineNumber: 247,
                                    columnNumber: 19
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/components/day-accordion.tsx",
                            lineNumber: 245,
                            columnNumber: 15
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/day-accordion.tsx",
                        lineNumber: 244,
                        columnNumber: 13
                    }, this),
                    day.javascriptConcept && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Section, {
                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$code$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Code$3e$__["Code"], {
                            className: "w-5 h-5"
                        }, void 0, false, {
                            fileName: "[project]/components/day-accordion.tsx",
                            lineNumber: 255,
                            columnNumber: 28
                        }, void 0),
                        title: "JavaScript Concept of the Day",
                        iconColor: "text-accent",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "p-6 rounded-xl bg-gradient-to-br from-accent/10 to-amber-500/10 border border-accent/20",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                    className: "text-lg font-bold text-foreground mb-3",
                                    children: day.javascriptConcept.name
                                }, void 0, false, {
                                    fileName: "[project]/components/day-accordion.tsx",
                                    lineNumber: 257,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-sm text-muted-foreground leading-relaxed",
                                    children: day.javascriptConcept.explanation
                                }, void 0, false, {
                                    fileName: "[project]/components/day-accordion.tsx",
                                    lineNumber: 258,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/day-accordion.tsx",
                            lineNumber: 256,
                            columnNumber: 15
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/day-accordion.tsx",
                        lineNumber: 255,
                        columnNumber: 13
                    }, this),
                    day.revisionDrill && day.revisionDrill.tasks.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Section, {
                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__["BookOpen"], {
                            className: "w-5 h-5"
                        }, void 0, false, {
                            fileName: "[project]/components/day-accordion.tsx",
                            lineNumber: 265,
                            columnNumber: 28
                        }, void 0),
                        title: "10-Minute Revision Drill",
                        iconColor: "text-accent-teal",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                            className: "space-y-3",
                            children: day.revisionDrill.tasks.map((task, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                    className: "text-sm text-foreground flex items-start gap-3 p-3 rounded-lg bg-muted/50",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-accent-teal font-bold min-w-[24px]",
                                            children: [
                                                i + 1,
                                                "."
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/day-accordion.tsx",
                                            lineNumber: 269,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "leading-relaxed",
                                            children: task
                                        }, void 0, false, {
                                            fileName: "[project]/components/day-accordion.tsx",
                                            lineNumber: 270,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, i, true, {
                                    fileName: "[project]/components/day-accordion.tsx",
                                    lineNumber: 268,
                                    columnNumber: 19
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/components/day-accordion.tsx",
                            lineNumber: 266,
                            columnNumber: 15
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/day-accordion.tsx",
                        lineNumber: 265,
                        columnNumber: 13
                    }, this),
                    day.refactoringTasks && day.refactoringTasks.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Section, {
                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$code$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Code$3e$__["Code"], {
                            className: "w-5 h-5"
                        }, void 0, false, {
                            fileName: "[project]/components/day-accordion.tsx",
                            lineNumber: 279,
                            columnNumber: 28
                        }, void 0),
                        title: "Refactoring Tasks",
                        iconColor: "text-primary",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-4",
                            children: day.refactoringTasks.map((task, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "p-4 rounded-xl bg-primary/5 border border-primary/20",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm text-foreground leading-relaxed",
                                        children: task.description
                                    }, void 0, false, {
                                        fileName: "[project]/components/day-accordion.tsx",
                                        lineNumber: 283,
                                        columnNumber: 21
                                    }, this)
                                }, i, false, {
                                    fileName: "[project]/components/day-accordion.tsx",
                                    lineNumber: 282,
                                    columnNumber: 19
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/components/day-accordion.tsx",
                            lineNumber: 280,
                            columnNumber: 15
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/day-accordion.tsx",
                        lineNumber: 279,
                        columnNumber: 13
                    }, this),
                    day.buildGuideSummary && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Section, {
                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$folder$2d$tree$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FolderTree$3e$__["FolderTree"], {
                            className: "w-5 h-5"
                        }, void 0, false, {
                            fileName: "[project]/components/day-accordion.tsx",
                            lineNumber: 292,
                            columnNumber: 28
                        }, void 0),
                        title: "Build Guide",
                        iconColor: "text-blue-500",
                        children: [
                            day.buildGuideSummary.folderStructure && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mb-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                        className: "text-sm font-bold text-foreground mb-2",
                                        children: "Folder Structure:"
                                    }, void 0, false, {
                                        fileName: "[project]/components/day-accordion.tsx",
                                        lineNumber: 295,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("pre", {
                                        className: "p-4 rounded-lg bg-muted text-xs font-mono text-foreground overflow-x-auto border border-border",
                                        children: day.buildGuideSummary.folderStructure
                                    }, void 0, false, {
                                        fileName: "[project]/components/day-accordion.tsx",
                                        lineNumber: 296,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/day-accordion.tsx",
                                lineNumber: 294,
                                columnNumber: 17
                            }, this),
                            day.buildGuideSummary.keySteps.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mb-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                        className: "text-sm font-bold text-foreground mb-3",
                                        children: "Key Build Steps:"
                                    }, void 0, false, {
                                        fileName: "[project]/components/day-accordion.tsx",
                                        lineNumber: 303,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                                        className: "space-y-2",
                                        children: day.buildGuideSummary.keySteps.map((step, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                className: "text-sm text-foreground flex items-start gap-3 p-3 rounded-lg bg-blue-500/5",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-blue-500 font-bold min-w-[24px]",
                                                        children: [
                                                            i + 1,
                                                            "."
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/day-accordion.tsx",
                                                        lineNumber: 307,
                                                        columnNumber: 25
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "leading-relaxed",
                                                        children: step
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/day-accordion.tsx",
                                                        lineNumber: 308,
                                                        columnNumber: 25
                                                    }, this)
                                                ]
                                            }, i, true, {
                                                fileName: "[project]/components/day-accordion.tsx",
                                                lineNumber: 306,
                                                columnNumber: 23
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/components/day-accordion.tsx",
                                        lineNumber: 304,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/day-accordion.tsx",
                                lineNumber: 302,
                                columnNumber: 17
                            }, this),
                            day.buildGuideSummary.keyConceptsUsed && day.buildGuideSummary.keyConceptsUsed.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                        className: "text-sm font-bold text-foreground mb-2",
                                        children: "Key Concepts:"
                                    }, void 0, false, {
                                        fileName: "[project]/components/day-accordion.tsx",
                                        lineNumber: 316,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-wrap gap-2",
                                        children: day.buildGuideSummary.keyConceptsUsed.map((concept, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "px-3 py-1 rounded-full bg-blue-500/10 text-blue-600 text-xs font-medium border border-blue-500/20",
                                                children: concept
                                            }, i, false, {
                                                fileName: "[project]/components/day-accordion.tsx",
                                                lineNumber: 319,
                                                columnNumber: 23
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/components/day-accordion.tsx",
                                        lineNumber: 317,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/day-accordion.tsx",
                                lineNumber: 315,
                                columnNumber: 17
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/day-accordion.tsx",
                        lineNumber: 292,
                        columnNumber: 13
                    }, this),
                    day.debuggingGuide && day.debuggingGuide.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Section, {
                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bug$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Bug$3e$__["Bug"], {
                            className: "w-5 h-5"
                        }, void 0, false, {
                            fileName: "[project]/components/day-accordion.tsx",
                            lineNumber: 331,
                            columnNumber: 28
                        }, void 0),
                        title: "Common Issues & Fixes",
                        iconColor: "text-orange-500",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-3",
                            children: day.debuggingGuide.map((issue, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "p-4 rounded-xl bg-orange-500/5 border border-orange-500/20",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-start gap-3 mb-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"], {
                                                    className: "w-4 h-4 text-orange-500 flex-shrink-0 mt-0.5"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/day-accordion.tsx",
                                                    lineNumber: 336,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-sm font-semibold text-foreground",
                                                    children: issue.symptom
                                                }, void 0, false, {
                                                    fileName: "[project]/components/day-accordion.tsx",
                                                    lineNumber: 337,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/day-accordion.tsx",
                                            lineNumber: 335,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-sm text-muted-foreground ml-7 leading-relaxed",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "font-medium text-green-600",
                                                    children: "Fix:"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/day-accordion.tsx",
                                                    lineNumber: 340,
                                                    columnNumber: 23
                                                }, this),
                                                " ",
                                                issue.fix
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/day-accordion.tsx",
                                            lineNumber: 339,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, i, true, {
                                    fileName: "[project]/components/day-accordion.tsx",
                                    lineNumber: 334,
                                    columnNumber: 19
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/components/day-accordion.tsx",
                            lineNumber: 332,
                            columnNumber: 15
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/day-accordion.tsx",
                        lineNumber: 331,
                        columnNumber: 13
                    }, this),
                    day.testingChecklist && day.testingChecklist.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Section, {
                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                            className: "w-5 h-5"
                        }, void 0, false, {
                            fileName: "[project]/components/day-accordion.tsx",
                            lineNumber: 350,
                            columnNumber: 28
                        }, void 0),
                        title: "Testing Checklist",
                        iconColor: "text-green-600",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                            className: "space-y-2",
                            children: day.testingChecklist.map((item, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                    className: "flex items-start gap-3 p-3 rounded-lg bg-green-600/5 border border-green-600/10",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                                            className: "w-5 h-5 text-green-600 flex-shrink-0 mt-0.5"
                                        }, void 0, false, {
                                            fileName: "[project]/components/day-accordion.tsx",
                                            lineNumber: 354,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-sm text-foreground leading-relaxed",
                                            children: item.description
                                        }, void 0, false, {
                                            fileName: "[project]/components/day-accordion.tsx",
                                            lineNumber: 355,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, i, true, {
                                    fileName: "[project]/components/day-accordion.tsx",
                                    lineNumber: 353,
                                    columnNumber: 19
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/components/day-accordion.tsx",
                            lineNumber: 351,
                            columnNumber: 15
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/day-accordion.tsx",
                        lineNumber: 350,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$notes$2d$section$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["NotesSection"], {
                        day: day,
                        onUpdate: onUpdate
                    }, void 0, false, {
                        fileName: "[project]/components/day-accordion.tsx",
                        lineNumber: 363,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/day-accordion.tsx",
                lineNumber: 66,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/day-accordion.tsx",
        lineNumber: 24,
        columnNumber: 5
    }, this);
}
function SelfTestQuestion({ question, answer }) {
    const [showAnswer, setShowAnswer] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "p-4 rounded-xl bg-muted/30 border border-border/50 hover:border-primary/30 transition-colors",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-start justify-between gap-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-sm font-medium text-foreground leading-relaxed flex-1",
                        children: question
                    }, void 0, false, {
                        fileName: "[project]/components/day-accordion.tsx",
                        lineNumber: 376,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>setShowAnswer(!showAnswer),
                        className: "text-xs font-bold text-primary hover:text-accent-purple transition-colors px-3 py-1 rounded-lg bg-primary/10 hover:bg-primary/20",
                        children: showAnswer ? "Hide Answer" : "Show Answer"
                    }, void 0, false, {
                        fileName: "[project]/components/day-accordion.tsx",
                        lineNumber: 377,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/day-accordion.tsx",
                lineNumber: 375,
                columnNumber: 7
            }, this),
            showAnswer && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-3 pt-3 border-t border-border/30 animate-in fade-in slide-in-from-top-1 duration-200",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-sm text-accent font-medium leading-relaxed",
                    children: answer
                }, void 0, false, {
                    fileName: "[project]/components/day-accordion.tsx",
                    lineNumber: 386,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/day-accordion.tsx",
                lineNumber: 385,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/day-accordion.tsx",
        lineNumber: 374,
        columnNumber: 5
    }, this);
}
function Section({ icon, title, iconColor, children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-4",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: `${iconColor || "text-primary"} p-2.5 rounded-xl bg-gradient-to-br from-primary/10 to-accent-purple/10`,
                        children: icon
                    }, void 0, false, {
                        fileName: "[project]/components/day-accordion.tsx",
                        lineNumber: 402,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                        className: "font-bold text-lg text-foreground tracking-tight",
                        children: title
                    }, void 0, false, {
                        fileName: "[project]/components/day-accordion.tsx",
                        lineNumber: 407,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/day-accordion.tsx",
                lineNumber: 401,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pl-0",
                children: children
            }, void 0, false, {
                fileName: "[project]/components/day-accordion.tsx",
                lineNumber: 409,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/day-accordion.tsx",
        lineNumber: 400,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/day-card.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DayCard",
    ()=>DayCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_react-dom@19.2.0_react@19.2.0__react@19.2.0/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.454.0_react@19.2.0/node_modules/lucide-react/dist/esm/icons/circle-check.js [app-ssr] (ecmascript) <export default as CheckCircle2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Circle$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.454.0_react@19.2.0/node_modules/lucide-react/dist/esm/icons/circle.js [app-ssr] (ecmascript) <export default as Circle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$award$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Award$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.454.0_react@19.2.0/node_modules/lucide-react/dist/esm/icons/award.js [app-ssr] (ecmascript) <export default as Award>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Calendar$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.454.0_react@19.2.0/node_modules/lucide-react/dist/esm/icons/calendar.js [app-ssr] (ecmascript) <export default as Calendar>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.454.0_react@19.2.0/node_modules/lucide-react/dist/esm/icons/clock.js [app-ssr] (ecmascript) <export default as Clock>");
"use client";
;
;
function DayCard({ day, onToggleComplete, onOpenDay }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "group relative bg-card rounded-2xl border border-border overflow-hidden shadow-premium hover:shadow-premium-hover transition-all duration-300 hover:-translate-y-1 cursor-pointer",
        onClick: ()=>onOpenDay(day),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `h-1.5 ${day.completed ? "bg-primary" : "bg-muted"} transition-colors`
            }, void 0, false, {
                fileName: "[project]/components/day-card.tsx",
                lineNumber: 19,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "p-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-start justify-between mb-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                onClick: (e)=>{
                                    e.stopPropagation();
                                    onToggleComplete(day);
                                },
                                className: "flex-shrink-0 transition-transform hover:scale-110 cursor-pointer",
                                children: day.completed ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                                    className: "w-8 h-8 text-primary drop-shadow-sm"
                                }, void 0, false, {
                                    fileName: "[project]/components/day-card.tsx",
                                    lineNumber: 32,
                                    columnNumber: 29
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Circle$3e$__["Circle"], {
                                    className: "w-8 h-8 text-muted-foreground hover:text-primary transition-colors"
                                }, void 0, false, {
                                    fileName: "[project]/components/day-card.tsx",
                                    lineNumber: 34,
                                    columnNumber: 29
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/day-card.tsx",
                                lineNumber: 24,
                                columnNumber: 21
                            }, this),
                            day.badge && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-accent/20 to-amber-500/20 border border-accent/30 text-accent text-xs font-bold uppercase tracking-wide shadow-sm",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$award$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Award$3e$__["Award"], {
                                        className: "w-3.5 h-3.5"
                                    }, void 0, false, {
                                        fileName: "[project]/components/day-card.tsx",
                                        lineNumber: 39,
                                        columnNumber: 29
                                    }, this),
                                    day.badge
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/day-card.tsx",
                                lineNumber: 38,
                                columnNumber: 25
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/day-card.tsx",
                        lineNumber: 23,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mb-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-sm font-semibold text-primary uppercase tracking-wider",
                                children: [
                                    "Day ",
                                    day.dayNumber
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/day-card.tsx",
                                lineNumber: 47,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "text-xl font-bold text-foreground mt-1 group-hover:text-primary transition-colors line-clamp-2",
                                children: day.title
                            }, void 0, false, {
                                fileName: "[project]/components/day-card.tsx",
                                lineNumber: 48,
                                columnNumber: 21
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/day-card.tsx",
                        lineNumber: 46,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mb-4",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-sm text-muted-foreground line-clamp-3",
                            children: [
                                day.topics.slice(0, 3).join(" • "),
                                day.topics.length > 3 && "..."
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/day-card.tsx",
                            lineNumber: 55,
                            columnNumber: 21
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/day-card.tsx",
                        lineNumber: 54,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-4 text-xs text-muted-foreground",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-1.5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Calendar$3e$__["Calendar"], {
                                        className: "w-3.5 h-3.5"
                                    }, void 0, false, {
                                        fileName: "[project]/components/day-card.tsx",
                                        lineNumber: 64,
                                        columnNumber: 25
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            day.schedule.length,
                                            " sessions"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/day-card.tsx",
                                        lineNumber: 65,
                                        columnNumber: 25
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/day-card.tsx",
                                lineNumber: 63,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-1.5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
                                        className: "w-3.5 h-3.5"
                                    }, void 0, false, {
                                        fileName: "[project]/components/day-card.tsx",
                                        lineNumber: 68,
                                        columnNumber: 25
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            day.video.timestamps.length,
                                            " segments"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/day-card.tsx",
                                        lineNumber: 69,
                                        columnNumber: 25
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/day-card.tsx",
                                lineNumber: 67,
                                columnNumber: 21
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/day-card.tsx",
                        lineNumber: 62,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-4 pt-4 border-t border-border/50",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-2 h-2 rounded-full bg-accent-purple"
                                }, void 0, false, {
                                    fileName: "[project]/components/day-card.tsx",
                                    lineNumber: 76,
                                    columnNumber: 25
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-xs font-semibold text-muted-foreground",
                                    children: day.mainProject.title
                                }, void 0, false, {
                                    fileName: "[project]/components/day-card.tsx",
                                    lineNumber: 77,
                                    columnNumber: 25
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/day-card.tsx",
                            lineNumber: 75,
                            columnNumber: 21
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/day-card.tsx",
                        lineNumber: 74,
                        columnNumber: 17
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/day-card.tsx",
                lineNumber: 21,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 bg-gradient-to-br from-primary/5 to-accent-purple/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
            }, void 0, false, {
                fileName: "[project]/components/day-card.tsx",
                lineNumber: 83,
                columnNumber: 13
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/day-card.tsx",
        lineNumber: 14,
        columnNumber: 9
    }, this);
}
}),
"[project]/components/day-modal.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DayModal",
    ()=>DayModal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_react-dom@19.2.0_react@19.2.0__react@19.2.0/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.454.0_react@19.2.0/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$day$2d$accordion$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/day-accordion.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_react-dom@19.2.0_react@19.2.0__react@19.2.0/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
;
;
;
function DayModal({ day, isOpen, onClose, onUpdate }) {
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return ()=>{
            document.body.style.overflow = "unset";
        };
    }, [
        isOpen
    ]);
    if (!isOpen) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 z-50 flex items-start justify-center p-4 animate-in fade-in duration-200",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 bg-background/80 backdrop-blur-sm",
                onClick: onClose
            }, void 0, false, {
                fileName: "[project]/components/day-modal.tsx",
                lineNumber: 32,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-card rounded-2xl shadow-premium border border-border mt-8 animate-in slide-in-from-top-4 duration-300",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: onClose,
                        className: "sticky top-4 right-4 float-right z-10 p-2 rounded-xl bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground transition-colors shadow-sm",
                        "aria-label": "Close",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                            className: "w-5 h-5"
                        }, void 0, false, {
                            fileName: "[project]/components/day-modal.tsx",
                            lineNumber: 42,
                            columnNumber: 21
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/day-modal.tsx",
                        lineNumber: 37,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "p-8 pt-4",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$day$2d$accordion$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DayAccordion"], {
                            day: day,
                            onUpdate: onUpdate
                        }, void 0, false, {
                            fileName: "[project]/components/day-modal.tsx",
                            lineNumber: 47,
                            columnNumber: 21
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/day-modal.tsx",
                        lineNumber: 46,
                        columnNumber: 17
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/day-modal.tsx",
                lineNumber: 35,
                columnNumber: 13
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/day-modal.tsx",
        lineNumber: 30,
        columnNumber: 9
    }, this);
}
}),
"[project]/components/view-toggle.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ViewToggle",
    ()=>ViewToggle
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_react-dom@19.2.0_react@19.2.0__react@19.2.0/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layout$2d$list$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LayoutList$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.454.0_react@19.2.0/node_modules/lucide-react/dist/esm/icons/layout-list.js [app-ssr] (ecmascript) <export default as LayoutList>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layout$2d$grid$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LayoutGrid$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.454.0_react@19.2.0/node_modules/lucide-react/dist/esm/icons/layout-grid.js [app-ssr] (ecmascript) <export default as LayoutGrid>");
"use client";
;
;
function ViewToggle({ view, onViewChange }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex items-center gap-2 p-1 rounded-xl bg-muted/50 border border-border/60",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: ()=>onViewChange("list"),
                className: `flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 ${view === "list" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground hover:bg-muted/80"}`,
                "aria-label": "List view",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layout$2d$list$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LayoutList$3e$__["LayoutList"], {
                        className: "w-4 h-4"
                    }, void 0, false, {
                        fileName: "[project]/components/view-toggle.tsx",
                        lineNumber: 22,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "hidden sm:inline",
                        children: "List"
                    }, void 0, false, {
                        fileName: "[project]/components/view-toggle.tsx",
                        lineNumber: 23,
                        columnNumber: 17
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/view-toggle.tsx",
                lineNumber: 14,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: ()=>onViewChange("card"),
                className: `flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 ${view === "card" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground hover:bg-muted/80"}`,
                "aria-label": "Card view",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layout$2d$grid$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LayoutGrid$3e$__["LayoutGrid"], {
                        className: "w-4 h-4"
                    }, void 0, false, {
                        fileName: "[project]/components/view-toggle.tsx",
                        lineNumber: 33,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "hidden sm:inline",
                        children: "Cards"
                    }, void 0, false, {
                        fileName: "[project]/components/view-toggle.tsx",
                        lineNumber: 34,
                        columnNumber: 17
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/view-toggle.tsx",
                lineNumber: 25,
                columnNumber: 13
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/view-toggle.tsx",
        lineNumber: 13,
        columnNumber: 9
    }, this);
}
}),
"[project]/data/curriculum.json (json)", ((__turbopack_context__) => {

__turbopack_context__.v(JSON.parse("{\"days\":[{\"dayNumber\":1,\"title\":\"HTML & CSS Fundamentals\",\"completed\":false,\"badge\":\"HTML Master\",\"video\":{\"youtubeId\":\"ZxKM3DCV2kE\",\"timestamps\":[{\"label\":\"HTML Core - Structure, Text, Lists, Links, Images\",\"start\":0,\"end\":5400,\"description\":\"Learn HTML structure, text formatting, lists, links, and images. Code along with every example.\"},{\"label\":\"HTML Forms & Semantic HTML\",\"start\":5400,\"end\":7500,\"description\":\"Tables, forms (inputs, labels, buttons), and semantic tags like header, footer, and article.\"},{\"label\":\"CSS Basics - Selectors, Colors, Fonts\",\"start\":7500,\"end\":9000,\"description\":\"Introduction to CSS, selectors (id, class, element), colors, and fonts.\"},{\"label\":\"The Box Model\",\"start\":9000,\"end\":11700,\"description\":\"Understanding margins, padding, borders, and basic layout flow.\"}]},\"schedule\":[{\"start\":\"09:00\",\"end\":\"09:15\",\"title\":\"Warmup & Setup\",\"description\":\"Install VS Code, setup folder structure, prepare water/coffee\"},{\"start\":\"09:15\",\"end\":\"10:45\",\"title\":\"Session 1: HTML Core\",\"description\":\"Watch video on HTML structure, text, lists, links, and images. Code along with every example\"},{\"start\":\"10:45\",\"end\":\"11:00\",\"title\":\"Short Break\",\"description\":\"Walk away from screen\"},{\"start\":\"11:00\",\"end\":\"12:30\",\"title\":\"Session 2: HTML Forms & Semantic HTML\",\"description\":\"Tables, forms (inputs, labels, buttons), and semantic tags\"},{\"start\":\"12:30\",\"end\":\"13:15\",\"title\":\"Long Break\",\"description\":\"Lunch and rest\"},{\"start\":\"13:15\",\"end\":\"14:15\",\"title\":\"Session 3: CSS Basics\",\"description\":\"Introduction to CSS, selectors, colors, and fonts\"},{\"start\":\"14:15\",\"end\":\"14:25\",\"title\":\"Short Break\",\"description\":\"Stretch\"},{\"start\":\"14:25\",\"end\":\"15:30\",\"title\":\"Session 4: The Box Model\",\"description\":\"Margins, padding, borders, and basic layout flow\"},{\"start\":\"15:30\",\"end\":\"16:30\",\"title\":\"Main Project Build\",\"description\":\"Apply everything to build the Personal Resume\"}],\"topics\":[\"HTML5 Structure\",\"Semantic HTML\",\"HTML Forms\",\"CSS Selectors\",\"The Box Model\"],\"milestones\":[\"Set up a functional development environment (VS Code + Chrome)\",\"Build a multi-page website skeleton using Semantic HTML\",\"Style a page using an external CSS stylesheet without breaking the layout\"],\"mainProject\":{\"title\":\"Professional HTML/CSS Resume\",\"description\":\"Build a professional resume website using semantic HTML structure, lists, linked resources (images, stylesheets), and basic box-model styling. This is the classic 'Hello World' of web design.\",\"folderStructure\":\"/my-resume-project\\n  ├── index.html\\n  ├── contact.html\\n  ├── styles.css\\n  └── /assets\\n       └── profile.jpg\",\"steps\":[\"Create a folder named 'my-resume-project' on your desktop\",\"Open VS Code and use File > Open Folder to select it\",\"Create index.html and generate the boilerplate (type ! and hit Tab)\",\"Inside <body>, add a <header> tag containing an <h1> with your name and a <p> with your title\",\"Add an image to the /assets folder and link it in the header using <img src=\\\"assets/profile.jpg\\\" alt=\\\"Profile Photo\\\">\",\"Create a <main> section with a <section> containing <h2>Education</h2>\",\"Add an unordered list <ul> for your schools/degrees\",\"Create another <section> for 'Skills' and use a list to show 5 skills\",\"Create a <footer> with a copyright notice and email link\",\"Create contact.html and add an HTML Form with input fields\",\"Add inputs: Name (text input) and Message (textarea)\",\"Add a submit button\",\"In index.html, add a link to contact.html in the header or footer\",\"Create styles.css and link it in both HTML files\",\"In CSS, set body font-family to sans-serif and margin to 0\",\"Style the header with background color, white text, and padding\",\"Style the profile image with width 150px and border-radius 50%\",\"Style sections with margin-bottom and padding\",\"Open index.html in your browser to verify the layout\",\"Check that clicking 'Contact Me' navigates to the form page\"],\"keyConceptsUsed\":[\"Linking Resources: Connecting CSS and Images\",\"Block vs. Inline Elements\",\"Attributes: Using src, href, alt, type\",\"CSS Classes: Reusing styles across multiple sections\",\"Grouping Content: Using div or section to manage layout\"]},\"microProject\":{\"title\":\"Restaurant Menu Card\",\"goal\":\"Practice CSS Classes and specific selectors\",\"durationMin\":45,\"steps\":[\"Create menu.html and menu.css\",\"Add a main <div> with class 'menu-container'\",\"Add an <h1> 'Daily Specials'\",\"Create 3 items using <div> with class 'menu-item'\",\"Inside each item: <h3>Item Name</h3>, <p class=\\\"desc\\\">Description</p>, <span class=\\\"price\\\">$10</span>\",\"In CSS, give .menu-container a max-width of 600px and center it with margin: 0 auto\",\"Style .menu-item with a bottom border: border-bottom: 1px dotted #ccc\",\"Make the .price bold and green: color: green; font-weight: bold;\",\"Make the .desc italic and gray\"]},\"testingChecklist\":[{\"description\":\"index.html loads without errors\",\"checked\":false},{\"description\":\"CSS styles are applied (backgrounds visible)\",\"checked\":false},{\"description\":\"Profile image appears; if broken, alt text is visible\",\"checked\":false},{\"description\":\"Navigation link to contact.html works\",\"checked\":false},{\"description\":\"Form input fields are typable\",\"checked\":false},{\"description\":\"Lists (Education/Skills) have bullet points\",\"checked\":false},{\"description\":\"Text is centered or structured neatly (menu project)\",\"checked\":false},{\"description\":\"Prices are distinct from descriptions (menu project)\",\"checked\":false}],\"debuggingGuide\":[{\"symptom\":\"Styles not loading\",\"fix\":\"Check <link> tag href path. Ensure styles.css is in the same folder as HTML\"},{\"symptom\":\"Image broken icon\",\"fix\":\"Check file extension (.jpg vs .jpeg vs .png). Ensure path is assets/filename\"},{\"symptom\":\"Changes not showing in browser\",\"fix\":\"Save the file in VS Code (Ctrl+S) and Refresh browser (Ctrl+R/F5)\"},{\"symptom\":\"Everything is on one line\",\"fix\":\"You might be using <span> instead of <div> or <p>. Use Block elements for structure\"},{\"symptom\":\"Extra space around the page edges\",\"fix\":\"Add body { margin: 0; } to CSS (browsers add default margin)\"},{\"symptom\":\"Form button does nothing\",\"fix\":\"Normal behavior for static HTML. It will refresh the page\"},{\"symptom\":\"You applied color: red to an <h1> in CSS, but it remains black\",\"fix\":\"Find the specific syntax error (missing semicolon? misspelled selector? file not saved?)\"},{\"symptom\":\"Your image is huge and taking up the whole screen\",\"fix\":\"Use CSS to constrain the image max-width to 100%\"}],\"selfTestQuestions\":[{\"question\":\"What is the difference between <ol> and <ul>?\",\"answer\":\"<ol> is Ordered (numbered) list, <ul> is Unordered (bulleted) list\"},{\"question\":\"Which tag is used to define the most important heading?\",\"answer\":\"<h1>\"},{\"question\":\"What are the three main parts of the CSS Box Model (inside to outside)?\",\"answer\":\"Content -> Padding -> Border -> Margin\"},{\"question\":\"How do you make a comment in HTML vs CSS?\",\"answer\":\"HTML: <!-- comment -->, CSS: /* comment */\"}],\"javascriptConcept\":{\"name\":\"Variables (let vs const)\",\"explanation\":\"Even though we didn't code logic today, understand that data needs a container. 'let' is a container where the value can change (e.g., let score = 0;). 'const' is a container where the value cannot be reassigned (e.g., const pi = 3.14;). Note: Avoid 'var' (it's the old way).\"},\"revisionDrill\":{\"tasks\":[\"Open your index.html from the Main Project. Read the code out loud to yourself explaining what each tag does\",\"Open a blank notepad and type out the HTML5 boilerplate structure (html, head, body) from memory without looking\",\"Write the CSS syntax for a class selector named .box giving it a width of 100px\"]},\"documentationStudy\":{\"resources\":[\"https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web\",\"https://developer.mozilla.org/en-US/docs/Learn/HTML/Introduction_to_HTML/Getting_started\",\"https://developer.mozilla.org/en-US/docs/Learn/CSS/First_steps\"],\"focusPoints\":[\"Difference between Tags (<p>) and Elements (The whole <p>Content</p> block)\",\"The concept of the DOM (brief intro in MDN)\",\"How CSS Cascades (Last rule wins principle)\"]},\"practice\":{\"exercises\":[\"Create an HTML link that opens in a new tab (target=\\\"_blank\\\")\",\"Create a nested list: A list of fruits, where 'Citrus' breaks down into 'Lemon' and 'Orange'\",\"Create a CSS rule that turns all paragraphs red, but only if they are inside a <footer>\",\"Create a button that looks like a pill (high border-radius)\",\"Take a block of text using multiple <br> tags to make space. Refactor it to use CSS margin or padding on <p> tags instead\"],\"debugging\":[]},\"motivation\":\"Every expert developer started exactly where you are today—staring at a blank screen and typing <h1>Hello World</h1>. You have taken the hardest step: starting.\",\"disciplineRules\":[\"Do not copy-paste code today. Type every single character yourself to build muscle memory\",\"Errors are not failures; they are clues. The browser is telling me exactly what to fix\",\"Keep your phone in another room during the 90-minute study blocks\"],\"notes\":\"\",\"endOfDaySummaryTemplate\":{\"completedTasks\":[],\"challengesFaced\":\"\",\"lessonsLearned\":\"\",\"tomorrowGoals\":[\"Move into Advanced CSS (Flexbox/Grid) to layout pages professionally\"],\"achievements\":\"Built first Resume site; understood the Box Model\",\"todayBuilt\":\"\",\"syntaxMemorized\":\"\"}},{\"dayNumber\":2,\"title\":\"CSS Layouts & Flexbox Mastery\",\"completed\":false,\"badge\":\"Flexbox Master\",\"video\":{\"youtubeId\":\"ZxKM3DCV2kE\",\"timestamps\":[{\"label\":\"Flexbox Fundamentals\",\"start\":6832,\"end\":8332,\"description\":\"Display Flex, Direction, Justify Content, Align Items. Code small demos for each property.\"},{\"label\":\"Advanced Flexbox\",\"start\":8332,\"end\":9332,\"description\":\"Flex Wrap, Flex Basis, Shrink/Grow. Understanding Main Axis vs Cross Axis.\"},{\"label\":\"CSS Positioning\",\"start\":9332,\"end\":9932,\"description\":\"Static, Relative, Absolute, Fixed, and Sticky. Understanding z-index.\"},{\"label\":\"Layout Strategy - Google Clone\",\"start\":9932,\"end\":10108,\"description\":\"Breakdown UI into boxes (Header, Sidebar, Content, Footer) using Flexbox.\"}]},\"schedule\":[{\"start\":\"09:00\",\"end\":\"09:15\",\"title\":\"Warmup\",\"description\":\"Review Day 1 HTML/CSS Resume. Open VS Code\"},{\"start\":\"09:15\",\"end\":\"10:30\",\"title\":\"Session 1: Flexbox Fundamentals\",\"description\":\"Watch video on Flexbox (Display Flex, Direction, Justify Content, Align Items). Code small demos for each property\"},{\"start\":\"10:30\",\"end\":\"10:45\",\"title\":\"Short Break\",\"description\":\"Hydrate and move around\"},{\"start\":\"10:45\",\"end\":\"12:00\",\"title\":\"Session 2: Advanced Flexbox\",\"description\":\"Flex Wrap, Flex Basis, Shrink/Grow. Understanding Main Axis vs Cross Axis\"},{\"start\":\"12:00\",\"end\":\"13:00\",\"title\":\"Long Break\",\"description\":\"Lunch\"},{\"start\":\"13:00\",\"end\":\"14:00\",\"title\":\"Session 3: CSS Positioning\",\"description\":\"Static, Relative, Absolute, Fixed, and Sticky. Understanding z-index\"},{\"start\":\"14:00\",\"end\":\"14:10\",\"title\":\"Short Break\",\"description\":\"Eye rest\"},{\"start\":\"14:10\",\"end\":\"15:15\",\"title\":\"Session 4: Layout Strategy\",\"description\":\"Breakdown UI into boxes using Flexbox. Watch Google Layout walkthrough\"},{\"start\":\"15:15\",\"end\":\"16:30\",\"title\":\"Main Project Build\",\"description\":\"Build a responsive Search Engine Home Page (Google Clone)\"}],\"topics\":[\"Flexbox Model\",\"Flex Properties (justify-content, align-items, flex-wrap)\",\"CSS Positioning\",\"Layout Analysis\"],\"milestones\":[\"Understand the difference between display: block and display: flex\",\"Successfully center a div both vertically and horizontally\",\"Build a layout that stays structured when the browser window resizes\"],\"mainProject\":{\"title\":\"Search Engine Home Page (Google Clone)\",\"description\":\"Build a responsive search engine homepage - the ultimate test of alignment. Push content to corners (Nav), center content (Logo/Search), and stick content to bottom (Footer).\",\"folderStructure\":\"/search-engine-clone\\n  ├── index.html\\n  ├── style.css\\n  └── /assets\\n       └── logo.png (or use text)\",\"steps\":[\"Create the folder structure\",\"In index.html, set up boilerplate and create three main children inside <body class=\\\"app-container\\\">: <header>, <main>, and <footer>\",\"Header: Inside <header>, add a <nav> with links (Gmail, Images) and a Sign In button\",\"Main: Inside <main>, add an <h1> (Logo), a <div class=\\\"search-box\\\"> (Input + Icon), and buttons (Search, Feeling Lucky)\",\"Footer: Inside <footer>, create two div sections: left-footer (Advertising, Business) and right-footer (Privacy, Terms)\",\"CSS Setup: Give body min-height: 100vh, margin: 0, display: flex, flex-direction: column\",\"Header Styling: Set header to display: flex, justify-content: flex-end, padding: 20px to push links to top right\",\"Main Alignment: Set main to flex: 1 (pushes footer down). Set display: flex, flex-direction: column, justify-content: center, align-items: center\",\"Logo: Style h1 to be large (font-size 4rem or 6rem)\",\"Search Bar: Style .search-box with width 500px, border-radius 24px, border 1px solid #dfe1e5, padding. Use display: flex inside if adding icons\",\"Hover Effects: Add :hover states to search box with box-shadow\",\"Buttons: Style buttons below search bar. Remove default borders, add light gray background, padding, and margin\",\"Footer Layout: Set footer background to #f2f2f2. Use display: flex, justify-content: space-between, padding: 15px\",\"Footer Mobile Check: Add flex-wrap: wrap to footer for small screens\",\"Link Styling: Remove underlines (text-decoration: none) and change colors to dark gray/black\",\"Detailing: Add user icon or letter in header if desired\",\"Debugging: Open in browser. Ensure footer sticks to bottom even on tall screens\",\"Final Polish: Check that center content stays centered when resizing window\"],\"keyConceptsUsed\":[\"Flex Direction: Switching between Row and Column\",\"Justify Content: Spacing items (space-between for footer, flex-end for header)\",\"Flex Grow: Using flex: 1 on Main to force footer to bottom\",\"Border Radius: Creating pill-shaped search bar\"]},\"microProject\":{\"title\":\"The Modal Overlay (Popup)\",\"goal\":\"Practice Positioning (Absolute vs Relative vs Fixed)\",\"durationMin\":45,\"steps\":[\"Create modal.html. Add a button 'Open Modal'\",\"Add a div with class overlay. Inside it, add a div with class modal-card\",\"Inside modal-card, add an h2 'Notice', a p 'This is a popup', and a button 'Close'\",\"CSS: Set .overlay to position: fixed, top: 0, left: 0, width: 100%, height: 100%, background: rgba(0,0,0,0.5)\",\"Set .modal-card to position: relative, background: white, width: 300px, padding: 20px, border-radius: 8px\",\"Centering: Use Flexbox on .overlay (display: flex, justify-content: center, align-items: center) to center the modal card\",\"Note: Since we don't know JS events yet, the modal will always be visible. Goal is styling the overlay\"]},\"testingChecklist\":[{\"description\":\"The Header links are on the top right\",\"checked\":false},{\"description\":\"The Logo and Search bar are perfectly centered in the middle of the screen\",\"checked\":false},{\"description\":\"The Footer stays at the very bottom of the window\",\"checked\":false},{\"description\":\"Hovering over the search input shows a shadow\",\"checked\":false},{\"description\":\"The layout does not show a horizontal scrollbar\",\"checked\":false},{\"description\":\"The dark overlay covers the entire screen (micro-project)\",\"checked\":false},{\"description\":\"The white modal card is perfectly centered (micro-project)\",\"checked\":false}],\"debuggingGuide\":[{\"symptom\":\"Footer is floating in the middle of the screen\",\"fix\":\"Ensure body has min-height: 100vh and main has flex: 1 (or flex-grow: 1)\"},{\"symptom\":\"Items are stacked when they should be side-by-side\",\"fix\":\"Apply display: flex to the container holding those items\"},{\"symptom\":\"Items are side-by-side but should be stacked\",\"fix\":\"Add flex-direction: column to the flex container\"},{\"symptom\":\"Search bar looks like a standard square box\",\"fix\":\"Increase border-radius to 20px or 50% equivalent. Remove default border\"},{\"symptom\":\"justify-content isn't working\",\"fix\":\"The container might not have a width. Flex alignment only works if there is extra space to move things around\"},{\"symptom\":\"You set justify-content: center, but the item doesn't move\",\"fix\":\"Check if the parent container actually has a width or height larger than the content. If the container shrinks to fit content, there is no space to center within\"},{\"symptom\":\"position: absolute is flying to the top of the browser window instead of the top of its parent card\",\"fix\":\"Add position: relative to the parent container\"}],\"selfTestQuestions\":[{\"question\":\"Which Flexbox property handles alignment along the Main Axis?\",\"answer\":\"justify-content\"},{\"question\":\"If flex-direction is column, does align-items handle vertical or horizontal alignment?\",\"answer\":\"Horizontal (Cross Axis)\"},{\"question\":\"What is the default value of position for all HTML elements?\",\"answer\":\"static\"},{\"question\":\"To center a single child div inside a parent div using Flexbox, which two properties do you set on the parent?\",\"answer\":\"justify-content: center; AND align-items: center; (plus display: flex)\"}],\"javascriptConcept\":{\"name\":\"Data Types (Primitives)\",\"explanation\":\"JavaScript has different 'types' of data. String: Text wrapped in quotes ('Hello', 'Code'). Number: Integers or decimals (2024, 3.14) - no quotes. Boolean: Logic switches (true, false). Undefined: A variable that has been declared but not assigned a value yet. Tip: You can check a type in the browser console using typeof. E.g., typeof 42.\"},\"revisionDrill\":{\"tasks\":[\"Open your Google Clone project. Inspect the page using Chrome DevTools. Toggle the display: flex checkbox off and on to see how the layout collapses without it\",\"Draw the flexbox axes (Main/Cross) on a piece of paper for flex-direction: row and flex-direction: column\",\"Write the CSS to make a footer stick to the bottom of a viewport using position: fixed\",\"List the 4 position values other than static\"]},\"documentationStudy\":{\"resources\":[\"https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Flexible_Box_Layout/Basic_Concepts_of_Flexbox\",\"https://css-tricks.com/snippets/css/a-guide-to-flexbox/\",\"https://developer.mozilla.org/en-US/docs/Web/CSS/position\"],\"focusPoints\":[\"justify-content vs align-items (Main Axis vs Cross Axis)\",\"How position: absolute looks for a parent with position: relative\",\"Bookmark CSS-Tricks Flexbox guide - it is the industry bible for Flexbox\"]},\"practice\":{\"exercises\":[\"Traffic Light: Create a container with 3 divs. Use Flexbox to stack them vertically. Give them red, yellow, green backgrounds\",\"Navigation Bar: Create a nav bar where the Logo is on the far left, and 3 links are on the far right (Hint: justify-content: space-between)\",\"Sticky Header: Create a long page of text. Make the header stick to the top of the screen when you scroll using position: sticky; top: 0;\",\"Z-Index: Create two boxes that overlap. Use z-index to make the one defined first in HTML appear on top of the second one\",\"Take yesterday's Resume project. Replace any <br> spacing or standard display: block layouts with Flexbox to create a two-column layout for Education and Skills\"],\"debugging\":[]},\"motivation\":\"CSS Layouts are notoriously frustrating for beginners. If items aren't moving where you want them, breathe. This is the hardest part of CSS. Once you 'get' Flexbox, you have a superpower.\",\"disciplineRules\":[\"Do not use margin-left or margin-top to position things arbitrarily. Use Flexbox alignment properties. This ensures responsiveness\",\"I am not just painting a picture; I am building a flexible grid that adapts to any screen size\",\"Close all browser tabs that are not related to the project or the documentation\"],\"notes\":\"\",\"endOfDaySummaryTemplate\":{\"achievements\":\"Built a responsive Search UI; Mastered alignment\",\"struggles\":\"\",\"tomorrowPlan\":\"\",\"completedTasks\":[],\"challengesFaced\":\"\",\"lessonsLearned\":\"\",\"tomorrowGoals\":[\"Introduce JavaScript Logic to make buttons and forms actually do something\"],\"todayBuilt\":\"\",\"todayLearned\":\"\",\"syntaxMemorized\":\"\"}},{\"dayNumber\":3,\"title\":\"JavaScript Fundamentals - DOM & Events\",\"completed\":false,\"badge\":\"JavaScript Starter\",\"video\":{\"youtubeId\":\"ZxKM3DCV2kE\",\"timestamps\":[{\"label\":\"JS Fundamentals - Loops & Functions\",\"start\":14485,\"end\":15900,\"description\":\"For loops, while loops, and writing reusable functions (parameters, return values)\"},{\"label\":\"The DOM (Document Object Model)\",\"start\":15900,\"end\":17400,\"description\":\"What the DOM is, document.getElementById, querySelector, and changing content (innerText, innerHTML, style)\"},{\"label\":\"Events & Event Listeners\",\"start\":17400,\"end\":18600,\"description\":\"Event Listeners (click, submit, keydown). Making websites react to user actions\"},{\"label\":\"DOM Projects - To-Do List\",\"start\":18600,\"end\":23400,\"description\":\"Building interactive applications with DOM manipulation\"}]},\"schedule\":[{\"start\":\"09:00\",\"end\":\"10:30\",\"title\":\"Session 1: JS Fundamentals - Loops & Functions\",\"description\":\"Watch video on for loops, while loops, and writing reusable functions\"},{\"start\":\"10:30\",\"end\":\"10:45\",\"title\":\"Short Break\",\"description\":\"Hydrate\"},{\"start\":\"10:45\",\"end\":\"12:15\",\"title\":\"Session 2: The DOM\",\"description\":\"Learn the Document Object Model. document.getElementById, querySelector, changing content\"},{\"start\":\"12:15\",\"end\":\"13:00\",\"title\":\"Long Break\",\"description\":\"Lunch\"},{\"start\":\"13:00\",\"end\":\"14:00\",\"title\":\"Session 3: Events\",\"description\":\"Event Listeners (click, submit, keydown). Making websites react to user actions\"},{\"start\":\"14:00\",\"end\":\"15:30\",\"title\":\"Main Project Build\",\"description\":\"Interactive To-Do List (DOM Manipulation)\"},{\"start\":\"15:30\",\"end\":\"16:30\",\"title\":\"Micro-Project\",\"description\":\"Color Flipper (Background changer)\"}],\"topics\":[\"Loops (for/while)\",\"Functions (parameters, return values)\",\"DOM (Document Object Model)\",\"DOM Selection (getElementById, querySelector)\",\"Events & Event Listeners\"],\"milestones\":[\"Write a function that accepts input and returns a calculated result\",\"Select an HTML element using JavaScript and change its text color dynamically\",\"Create a button that executes a specific function when clicked\"],\"mainProject\":{\"title\":\"Interactive To-Do List\",\"description\":\"Build the quintessential DOM project. Type a task, click 'Add', and JavaScript creates a new HTML element and displays it on the page with delete functionality.\",\"folderStructure\":\"/todo-app\\n  ├── index.html\\n  ├── style.css\\n  └── script.js\",\"steps\":[\"Setup: Create folder todo-app and files. Link CSS and JS to HTML\",\"HTML: Create a div container with <h2>My Tasks</h2>\",\"Add input field: <input type=\\\"text\\\" id=\\\"taskInput\\\" placeholder=\\\"New Task...\\\">\",\"Add button: <button id=\\\"addBtn\\\">Add Task</button>\",\"Add empty list: <ul id=\\\"taskList\\\"></ul>\",\"CSS: Style container to be centered. Style list with list-style: none, padding, and border-bottom\",\"JS Selection: Select elements using const: input, btn, list variables with getElementById\",\"Event Listener: Add click listener to button: btn.addEventListener('click', addTask)\",\"Function Definition: Create function addTask() { ... }\",\"Get Value: Inside function, get text: const taskText = input.value\",\"Validation: Add if check: if (taskText === '') { alert('Please enter a task'); return; }\",\"Create Element: Create new list item: const li = document.createElement('li')\",\"Set Content: Set text: li.innerText = taskText\",\"Append: Add new li to ul: list.appendChild(li)\",\"Clear Input: Clear box after adding: input.value = ''\",\"Delete Button: Create delete button for each task: const deleteBtn = document.createElement('button')\",\"Set Delete Text: deleteBtn.innerText = 'X' and append to li\",\"Delete Logic: Add listener: deleteBtn.addEventListener('click', function() { list.removeChild(li); })\"],\"keyConceptsUsed\":[\"document.getElementById(): Finding elements\",\"value property: Reading user input\",\"createElement() & appendChild(): Creating HTML on the fly\",\"Event Listeners: Running code on click\",\"Scope: Variables inside function vs outside\"]},\"microProject\":{\"title\":\"The Color Flipper\",\"goal\":\"Practice changing CSS styles via JavaScript\",\"durationMin\":45,\"steps\":[\"Create color.html. Add <button id=\\\"btn\\\">Change Color</button> and <span id=\\\"colorName\\\">#FFFFFF</span>\",\"In JS, create array of colors: const colors = ['red', 'green', 'blue', '#f15025']\",\"Select the button and the body\",\"Add click listener to the button\",\"Inside function: Generate random number between 0 and colors.length - 1\",\"Use: const randomNumber = Math.floor(Math.random() * colors.length)\",\"Set: document.body.style.backgroundColor = colors[randomNumber]\",\"Update span text: document.getElementById('colorName').innerText = colors[randomNumber]\"]},\"testingChecklist\":[{\"description\":\"Clicking 'Add Task' adds the text to the list\",\"checked\":false},{\"description\":\"Clicking 'Add Task' with empty input shows an alert\",\"checked\":false},{\"description\":\"The input field clears after adding a task\",\"checked\":false},{\"description\":\"The 'X' button removes that specific line item\",\"checked\":false},{\"description\":\"Color Flipper: Clicking button changes background color\",\"checked\":false},{\"description\":\"Color Flipper: Text span updates to match background name\",\"checked\":false}],\"debuggingGuide\":[{\"symptom\":\"Button clicks but nothing happens\",\"fix\":\"Check console for errors. Verify btn.addEventListener is spelled correctly. Ensure script.js is linked after HTML elements (or use defer)\"},{\"symptom\":\"[object HTMLInputElement] appears in the list\",\"fix\":\"You probably used li.innerText = input instead of li.innerText = input.value\"},{\"symptom\":\"New tasks replace old ones instead of adding to the list\",\"fix\":\"Ensure you are using appendChild on the ul, not rewriting ul.innerHTML\"},{\"symptom\":\"Uncaught TypeError: Cannot read property 'addEventListener' of null\",\"fix\":\"Script ran before HTML existed. Move <script> tag to bottom of <body> or add defer attribute\"},{\"symptom\":\"Infinite Loop - browser freezes\",\"fix\":\"Check your while or for loop. Did you forget to increment the counter (i++)?\"}],\"selfTestQuestions\":[{\"question\":\"How do you access the HTML inside a div using JavaScript? (Property name)\",\"answer\":\"element.innerHTML (or innerText/textContent)\"},{\"question\":\"What does element.style.backgroundColor = 'red' do?\",\"answer\":\"Changes the inline CSS background color to red\"},{\"question\":\"What is the syntax for a standard for loop?\",\"answer\":\"for (let i = 0; i < limit; i++) { ... }\"},{\"question\":\"How do you stop a function from running and send a value back?\",\"answer\":\"return value;\"}],\"javascriptConcept\":{\"name\":\"The DOM Tree & Selection\",\"explanation\":\"Your HTML page is converted into an Object tree by the browser. 'document' is the root. 'document.body' is the body. We use Selectors to grab branches of this tree. getElementById('id'): Very fast, specific. querySelector('.class'): Flexible, selects like CSS.\"},\"revisionDrill\":{\"tasks\":[\"Open your To-Do app code. Trace the path of the data: Input Box -> JS Variable -> New HTML Element -> Page\",\"Write the command to create a new <div> in JS (document.create...)\",\"Write the command to attach a 'click' event to a button\",\"Write a loop that counts down from 10 to 1\"]},\"documentationStudy\":{\"resources\":[\"https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction\",\"https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelector\"],\"focusPoints\":[\"Difference between querySelector (gets first match) and querySelectorAll (gets NodeList of all matches)\",\"How the DOM is a 'Tree' structure\"]},\"practice\":{\"exercises\":[\"Loops: Write a for loop that logs numbers 1 to 10\",\"Loops: Write a loop that logs only even numbers from 0 to 20\",\"Functions: Write a function add(a, b) that returns the sum. console.log(add(5, 3)) should print 8\",\"DOM: Create a paragraph <p id=\\\"demo\\\">Hello</p>. Write JS to change its text to 'Goodbye' and color to red\",\"Refactoring: If you have 3 buttons that do similar things, write one function and attach it to all 3\"],\"debugging\":[]},\"motivation\":\"Today you made the web page alive. It responds to you. This is the moment you transition from a 'Designer' (making things look good) to a 'Developer' (making things work).\",\"disciplineRules\":[\"Finish the functionality first. Do not spend 2 hours picking the perfect shade of blue before the Add button works. Logic first, decoration second\",\"I control the page. The HTML is just my starting point; JavaScript allows me to rewrite it at will\",\"Write at least 3 different for loops from memory without looking at the docs\"],\"notes\":\"\",\"endOfDaySummaryTemplate\":{\"achievements\":\"Built an interactive application (To-Do List); Mastered basic events\",\"struggles\":\"\",\"tomorrowPlan\":\"\",\"completedTasks\":[],\"challengesFaced\":\"\",\"lessonsLearned\":\"\",\"tomorrowGoals\":[\"Get serious with Arrays and Objects—structuring complex data to build bigger apps\"],\"todayBuilt\":\"\",\"todayLearned\":\"\",\"syntaxMemorized\":\"\"}},{\"dayNumber\":4,\"title\":\"ES6, Arrays & Data Persistence\",\"completed\":false,\"badge\":\"Data Master\",\"video\":{\"youtubeId\":\"ZxKM3DCV2kE\",\"timestamps\":[{\"label\":\"ES6 & Objects\",\"start\":23400,\"end\":25200,\"description\":\"ES6 features (Arrow Functions, Template Literals, Destructuring) and JavaScript Objects (properties, methods, this)\"},{\"label\":\"Arrays & Higher Order Methods\",\"start\":25200,\"end\":27600,\"description\":\"Deep dive into Arrays. Learn forEach, map, filter, and reduce - critical for modern development\"},{\"label\":\"JSON & LocalStorage\",\"start\":27600,\"end\":28800,\"description\":\"Store data in browser so it doesn't disappear on refresh (localStorage.setItem, JSON.stringify)\"},{\"label\":\"Data Persistence Projects\",\"start\":28800,\"end\":32400,\"description\":\"Building applications with persistent data storage\"}]},\"schedule\":[{\"start\":\"09:00\",\"end\":\"10:30\",\"title\":\"Session 1: ES6 & Objects\",\"description\":\"Watch video on ES6 features and JavaScript Objects\"},{\"start\":\"10:30\",\"end\":\"10:45\",\"title\":\"Short Break\",\"description\":\"Walk and stretch\"},{\"start\":\"10:45\",\"end\":\"12:15\",\"title\":\"Session 2: Arrays & Higher Order Methods\",\"description\":\"Deep dive into Arrays. Learn forEach, map, filter, and reduce\"},{\"start\":\"12:15\",\"end\":\"13:00\",\"title\":\"Long Break\",\"description\":\"Lunch\"},{\"start\":\"13:00\",\"end\":\"14:00\",\"title\":\"Session 3: JSON & LocalStorage\",\"description\":\"Learn data storage that persists across page reloads\"},{\"start\":\"14:00\",\"end\":\"15:30\",\"title\":\"Main Project Build\",\"description\":\"MyBookList (Library App with Data Persistence)\"},{\"start\":\"15:30\",\"end\":\"16:30\",\"title\":\"Micro-Project\",\"description\":\"User Filter (Array Filtering UI)\"}],\"topics\":[\"ES6 Syntax (Arrow functions, Template Literals)\",\"Objects (properties, methods, this)\",\"Higher Order Array Methods (map, filter, reduce)\",\"JSON (JavaScript Object Notation)\",\"LocalStorage (Browser persistent storage)\"],\"milestones\":[\"Refactor a standard function into an Arrow Function\",\"Use map to transform a list of numbers/strings\",\"Build an app that saves data even after closing the browser window\"],\"mainProject\":{\"title\":\"MyBookList - Library Manager\",\"description\":\"Build a digital library manager where you input book details and the app displays them in a table. Crucially uses LocalStorage so your book list remains saved even after refreshing the page.\",\"folderStructure\":\"/book-list\\n  ├── index.html\\n  ├── style.css\\n  └── app.js\",\"steps\":[\"Setup: Create folder and files. Link CSS and JS\",\"HTML UI: Create main container with <form id=\\\"book-form\\\">\",\"Form Fields: Add 3 inputs: Title, Author, ISBN. Add submit input\",\"Table: Create <table> with <thead> (Title, Author, ISBN, Actions) and <tbody id=\\\"book-list\\\">\",\"Book Class: Define class Book { constructor(title, author, isbn) { ... } }\",\"Event Listener: Listen for form 'submit' event\",\"Form Logic: Inside listener, prevent default (e.preventDefault()). Grab values from inputs\",\"Validation: If any field is empty, alert('Please fill in all fields')\",\"Display Logic: Create function addBookToUI(book) that creates <tr> element with book data\",\"Set innerHTML: <td>${book.title}</td><td>${book.author}</td><td>${book.isbn}</td><td><button class=\\\"delete\\\">X</button></td>\",\"Append: Append tr to #book-list\",\"Clear Fields: Clear input values after adding\",\"Delete Logic: Add event listener to list using Event Delegation\",\"Check target: If e.target.classList.contains('delete'), remove parent row\",\"LocalStorage Helper: Create getBooks() that returns JSON.parse(localStorage.getItem('books')) || []\",\"Add to Storage: Create addBook(book) that pushes to array and saves with JSON.stringify\",\"Remove from Storage: Create removeBook(isbn) that filters and re-saves\",\"Initialize: On DOMContentLoaded, call getBooks() and loop through to call addBookToUI() for each\"],\"keyConceptsUsed\":[\"Objects/Classes: Structuring Book data\",\"Event Delegation: Listening on parent for child clicks\",\"JSON.stringify/parse: Converting objects to string for storage\",\"LocalStorage: Persistent data across sessions\",\"Template Literals: String interpolation with ${}\"]},\"microProject\":{\"title\":\"Array Filter UI\",\"goal\":\"Master filter() and map() array methods\",\"durationMin\":45,\"steps\":[\"Create filter.html. Add <input id=\\\"filter\\\" placeholder=\\\"Search names...\\\">\",\"Add <ul id=\\\"result\\\"></ul>\",\"In JS, create array of objects: const users = [{name: 'John'}, {name: 'Sarah'}, {name: 'Mike'}, {name: 'Anna'}]\",\"Write function showUsers(arr) that maps through array and sets ul.innerHTML to list items\",\"Call showUsers(users) initially to display all\",\"Add 'input' event listener to search box\",\"Inside listener: const searchTerm = e.target.value.toLowerCase()\",\"Use filter: const filtered = users.filter(user => user.name.toLowerCase().includes(searchTerm))\",\"Call showUsers(filtered) to update screen with filtered results\"]},\"testingChecklist\":[{\"description\":\"Adding a book adds a row to the table\",\"checked\":false},{\"description\":\"Clicking 'X' removes the row\",\"checked\":false},{\"description\":\"CRUCIAL: Refreshing page DOES NOT clear table - books stay there\",\"checked\":false},{\"description\":\"Adding book with empty fields triggers alert\",\"checked\":false},{\"description\":\"User Filter: Typing 'J' shows only matching names\",\"checked\":false},{\"description\":\"User Filter: Deleting text shows all users again\",\"checked\":false}],\"debuggingGuide\":[{\"symptom\":\"Data disappears on refresh\",\"fix\":\"Check localStorage.setItem code. Verify you are converting array to string using JSON.stringify. LocalStorage only stores strings\"},{\"symptom\":\"Delete button doesn't work\",\"fix\":\"You likely added listener to button directly before it existed. Use Event Delegation (add listener to tbody or table)\"},{\"symptom\":\"[object Object] appears in table\",\"fix\":\"You tried to print whole object. Access properties like book.title\"},{\"symptom\":\"Uncaught SyntaxError: Unexpected token o in JSON at position 1\",\"fix\":\"You tried to JSON.parse() something already an object, or parsed '[object Object]'. Check what you're saving to LocalStorage\"},{\"symptom\":\"map is returning undefined for every item\",\"fix\":\"You opened code block { ... } in arrow function but forgot return. e.g., arr.map(x => { x * 2 }) needs return x * 2\"}],\"selfTestQuestions\":[{\"question\":\"What does JSON.stringify() do?\",\"answer\":\"Converts a JavaScript Object/Array into a JSON String\"},{\"question\":\"What is the difference between localStorage and sessionStorage?\",\"answer\":\"localStorage persists forever (until cleared); sessionStorage lasts only until the tab is closed\"},{\"question\":\"Rewrite (x) => { return x + 1 } as concisely as possible\",\"answer\":\"x => x + 1\"},{\"question\":\"Does .filter() modify the original array?\",\"answer\":\"No, it returns a new array\"}],\"javascriptConcept\":{\"name\":\"Higher Order Array Methods (map, filter, reduce)\",\"explanation\":\"These are methods that take a function as an argument. forEach: 'Do something for every item' (no return value). map: 'Transform every item and give me a new list'. filter: 'Select specific items and give me a new list'. Why it matters: In React, you will use map constantly to display lists of data.\"},\"revisionDrill\":{\"tasks\":[\"Check your Book List app.js. Identify where you converted data from Object -> String -> Object\",\"Write the syntax for an arrow function that squares a number\",\"Write the line of code to save the string 'hello' into LocalStorage under the key 'greeting'\",\"Explain out loud what e.preventDefault() does in a form submission\"]},\"documentationStudy\":{\"resources\":[\"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map\",\"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter\",\"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify\"],\"focusPoints\":[\"How map returns a new array (doesn't change the original)\",\"How filter removes items based on a true/false condition\",\"The requirement for JSON keys to be strings\"]},\"practice\":{\"exercises\":[\"Arrow Functions: Rewrite function add(a,b) { return a+b; } as a one-line arrow function\",\"Map: Given [1, 2, 3], use .map() to create an array [2, 4, 6]\",\"Filter: Given [10, 5, 20, 3], use .filter() to keep only numbers greater than 9\",\"Objects: Create object car with properties brand and model. Log 'I drive a [brand] [model]' using Template Literals\",\"Refactoring: Take a for loop that pushes items into new array. Refactor to use .map()\"],\"debugging\":[]},\"motivation\":\"You are now handling data. This is the 'brain' of web development. Storing data and retrieving it is what separates a 'brochure' website from a real 'web application.'\",\"disciplineRules\":[\"Variable Naming: Stop using x, y, data, or arr. Use books, userList, filteredNumbers. Clear names make logic bugs obvious\",\"Data drives the UI. Don't hack the DOM directly. Update your data (array), then render UI from that data\",\"Use const by default. Only use let if you know the value will change. Never use var\"],\"notes\":\"\",\"endOfDaySummaryTemplate\":{\"achievements\":\"Built a persistent data app (Book List); Mastered Array methods\",\"struggles\":\"\",\"tomorrowPlan\":\"\",\"completedTasks\":[],\"challengesFaced\":\"\",\"lessonsLearned\":\"\",\"tomorrowGoals\":[\"Leave Vanilla JavaScript behind and start Asynchronous Programming (Fetching data from real servers/APIs)\"],\"todayBuilt\":\"\",\"todayLearned\":\"\",\"syntaxMemorized\":\"\"}},{\"dayNumber\":5,\"title\":\"Async JavaScript & API Integration\",\"completed\":false,\"badge\":\"API Master\",\"video\":{\"youtubeId\":\"ZxKM3DCV2kE\",\"timestamps\":[{\"label\":\"Async Theory & Promises\",\"start\":32400,\"end\":34200,\"description\":\"Asynchronous JavaScript, Callbacks, Promises (.then(), .catch()), and the Event Loop\"},{\"label\":\"The Fetch API\",\"start\":34200,\"end\":36300,\"description\":\"Request data from external servers. Replace XMLHttpRequest with fetch(). Handling JSON responses\"},{\"label\":\"Async / Await\",\"start\":36300,\"end\":37800,\"description\":\"Modern, clean way to handle promises using async and await syntax\"},{\"label\":\"Real-world API Projects\",\"start\":37800,\"end\":41400,\"description\":\"Building applications with external API integration\"}]},\"schedule\":[{\"start\":\"09:00\",\"end\":\"10:30\",\"title\":\"Session 1: Async Theory & Promises\",\"description\":\"Watch video on Asynchronous JavaScript. Understand Callbacks, Promises, and Event Loop\"},{\"start\":\"10:30\",\"end\":\"10:45\",\"title\":\"Short Break\",\"description\":\"Walk around\"},{\"start\":\"10:45\",\"end\":\"12:15\",\"title\":\"Session 2: The Fetch API\",\"description\":\"Learn how to request data from external servers. Handling JSON responses\"},{\"start\":\"12:15\",\"end\":\"13:00\",\"title\":\"Long Break\",\"description\":\"Lunch\"},{\"start\":\"13:00\",\"end\":\"14:00\",\"title\":\"Session 3: Async / Await\",\"description\":\"Modern, clean way to handle promises\"},{\"start\":\"14:00\",\"end\":\"15:30\",\"title\":\"Main Project Build\",\"description\":\"GitHub Profile Finder (Real-world API integration)\"},{\"start\":\"15:30\",\"end\":\"16:30\",\"title\":\"Micro-Project\",\"description\":\"Dad Joke Generator (Simple Fetch practice)\"}],\"topics\":[\"Synchronous vs. Asynchronous\",\"Promises\",\"Fetch API\",\"Async / Await\",\"HTTP Status Codes\"],\"milestones\":[\"Successfully fetch data from a public API and log it to the console\",\"Handle an API error (like 'User Not Found') gracefully in the UI\",\"Rewrite a Promise chain (.then) using async/await\"],\"mainProject\":{\"title\":\"GitHub Profile Finder\",\"description\":\"Type a GitHub username and fetch their live data (avatar, follower count, repo count) from the GitHub API. This is your first interaction with Real Data from the outside world.\",\"folderStructure\":\"/github-finder\\n  ├── index.html\\n  ├── style.css\\n  ├── app.js\\n  └── ui.js (Optional)\",\"steps\":[\"Setup: Create github-finder folder and files. Link CSS and JS\",\"HTML Search: Create container with <input id=\\\"searchUser\\\" placeholder=\\\"Github Username...\\\">\",\"HTML Profile Area: Add empty div with id=\\\"profile\\\"\",\"CSS: Style profile card (border, padding, image on left, info on right)\",\"JS Search Event: Add event listener for keyup on search input\",\"Debouncing: Check if e.target.value is not empty\",\"Fetch Function: Create async function getUser(user)\",\"The Fetch Call: Use await fetch(`https://api.github.com/users/${user}`)\",\"Response Handling: Convert response to JSON: const profile = await response.json()\",\"Show Profile: Create function showProfile(user)\",\"Use innerHTML on profile div with template literal\",\"Display: Show avatar, username, profile link, repos, and followers\",\"Error Handling: Check if (profile.message === 'Not Found')\",\"Show Alert: If true, show alert or custom div 'User not found'\",\"Clear Profile: If input is empty, clear #profile div HTML\"],\"keyConceptsUsed\":[\"Fetch API: fetch(url)\",\"Async/Await: async function and await response\",\"Template Literals: Injecting API data into HTML strings\",\"Debouncing (Basic): Responding to keystrokes\",\"API Limits: Understanding public API rate limits\"]},\"microProject\":{\"title\":\"Dad Joke Generator\",\"goal\":\"Practice headers in Fetch requests\",\"durationMin\":45,\"steps\":[\"Create joke.html. Add <h3> and <button id=\\\"jokeBtn\\\">Get Joke</button>\",\"In JS, select button and add click listener\",\"Create async function generateJoke()\",\"Set config: const config = { headers: { Accept: 'application/json' } }\",\"Fetch: const res = await fetch('https://icanhazdadjoke.com', config)\",\"Parse: const data = await res.json()\",\"Display: Insert data.joke into the <h3>\",\"Call generateJoke() once on page load so it's not empty\"]},\"testingChecklist\":[{\"description\":\"Typing valid GitHub username shows correct avatar and follower count\",\"checked\":false},{\"description\":\"Clicking 'View Profile' opens real GitHub page in new tab\",\"checked\":false},{\"description\":\"Typing gibberish name shows 'Not Found' alert\",\"checked\":false},{\"description\":\"Clearing search box clears profile result\",\"checked\":false},{\"description\":\"Dad Joke: Clicking button loads new joke without refreshing\",\"checked\":false},{\"description\":\"Dad Joke: Text updates instantly\",\"checked\":false}],\"debuggingGuide\":[{\"symptom\":\"Promise {<pending>} logged in console\",\"fix\":\"You forgot to use await or .then() when calling the async function\"},{\"symptom\":\"User not found even for valid users\",\"fix\":\"Check internet connection and API URL spelling. GitHub limits unauthenticated requests (60/hour). If hit limit, wait an hour\"},{\"symptom\":\"profile.avatar_url is undefined\",\"fix\":\"Log the data object to console (console.log(data)) to see exact field names\"},{\"symptom\":\"Uncaught SyntaxError: await is only valid in async functions\",\"fix\":\"You used await outside a function marked async. Wrap it in an async function\"},{\"symptom\":\"NetworkError when trying to fetch from http://mysite.com\",\"fix\":\"This is likely CORS. Browser blocks requests to different domains unless server allows it. Use public APIs designed for testing\"}],\"selfTestQuestions\":[{\"question\":\"What is the default HTTP method for fetch()?\",\"answer\":\"GET\"},{\"question\":\"What does response.json() return? (A string? An object? A Promise?)\",\"answer\":\"A Promise (that resolves to the JSON object)\"},{\"question\":\"Which block handles errors in async/await: .catch() or catch {}?\",\"answer\":\"try { ... } catch (error) { ... }\"},{\"question\":\"What status code indicates 'Not Found'?\",\"answer\":\"404\"}],\"javascriptConcept\":{\"name\":\"The Event Loop & Call Stack\",\"explanation\":\"JavaScript is single-threaded (can only do one thing at a time). Stack: Where code runs (synchronous). Web APIs: Where async tasks (fetch, setTimeout) wait. Queue: Where finished tasks wait to get back on stack. Event Loop: The 'traffic controller' that moves tasks from Queue to Stack when Stack is empty. This is why setTimeout(..., 0) doesn't run immediately—it has to go through the queue.\"},\"revisionDrill\":{\"tasks\":[\"Review your GitHub Finder app.js. Trace data flow: User Input -> Event -> Fetch -> API -> JSON -> DOM\",\"Write the skeleton of an async function\",\"Write a fetch call including the .then() chain\",\"Explain try / catch out loud\"]},\"documentationStudy\":{\"resources\":[\"https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch\",\"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises\",\"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function\"],\"focusPoints\":[\"The structure of a fetch request: URL -> Response -> JSON -> Data\",\"Why await can only be used inside an async function\",\"Visualize Pending, Fulfilled, Rejected states\"]},\"practice\":{\"exercises\":[\"Promise: Create a Promise that resolves after 2 seconds with 'Success!' using setTimeout\",\"Fetch: Use fetch('https://jsonplaceholder.typicode.com/todos/1') and log the title\",\"Async/Await: Refactor previous exercise to use async/await instead of .then()\",\"Error Handling: Wrap fetch call in try...catch to handle network error\",\"Refactoring: Take Callback Hell (nested Timeouts) and refactor to clean Promise chain or Async/Await\"],\"debugging\":[]},\"motivation\":\"Connecting to APIs is a superpower. You are no longer limited to data on your computer. You can build apps using data from NASA, Google, Spotify, or OpenWeather. The world is your database.\",\"disciplineRules\":[\"Handle your errors. Don't just code for the Happy Path. Real developers code for when API is down, user is offline, or data is missing\",\"I am not just a coder; I am an integrator. I connect systems together\",\"Do not use XMLHttpRequest. It is obsolete. Force yourself to use fetch or axios\"],\"notes\":\"\",\"endOfDaySummaryTemplate\":{\"achievements\":\"Built a real-world API app (GitHub Finder); Understood Async flow\",\"struggles\":\"\",\"tomorrowPlan\":\"\",\"completedTasks\":[],\"challengesFaced\":\"\",\"lessonsLearned\":\"\",\"tomorrowGoals\":[\"Start React. Take everything learned and move to the modern framework used by professional teams\"],\"todayBuilt\":\"\",\"todayLearned\":\"\",\"syntaxMemorized\":\"\"}},{\"dayNumber\":6,\"title\":\"React Fundamentals - Components & State\",\"completed\":false,\"badge\":\"React Developer\",\"video\":{\"youtubeId\":\"ZxKM3DCV2kE\",\"timestamps\":[{\"label\":\"React Intro & JSX\",\"start\":41400,\"end\":43200,\"description\":\"What is React, setting up environment (create-react-app), understanding JSX (JavaScript XML)\"},{\"label\":\"Components & Props\",\"start\":43200,\"end\":45300,\"description\":\"Split UI into reusable pieces (Header, Button, Task). Pass data down using Props\"},{\"label\":\"State & Hooks\",\"start\":45300,\"end\":46800,\"description\":\"The heart of React. Learn useState hook. Make UI update automatically when data changes\"},{\"label\":\"React Projects - Task Tracker\",\"start\":46800,\"end\":52200,\"description\":\"Building real React applications with components, props, and state\"}]},\"schedule\":[{\"start\":\"09:00\",\"end\":\"10:30\",\"title\":\"Session 1: React Intro & JSX\",\"description\":\"Watch video on What is React, setting up environment, understanding JSX\"},{\"start\":\"10:30\",\"end\":\"10:45\",\"title\":\"Short Break\",\"description\":\"Stretch\"},{\"start\":\"10:45\",\"end\":\"12:15\",\"title\":\"Session 2: Components & Props\",\"description\":\"Learn to split UI into reusable pieces. Pass data down using Props\"},{\"start\":\"12:15\",\"end\":\"13:00\",\"title\":\"Long Break\",\"description\":\"Lunch\"},{\"start\":\"13:00\",\"end\":\"14:00\",\"title\":\"Session 3: State & Hooks\",\"description\":\"Learn useState hook. How to make UI update automatically\"},{\"start\":\"14:00\",\"end\":\"15:30\",\"title\":\"Main Project Build\",\"description\":\"React Task Tracker (Part 1: UI & State)\"},{\"start\":\"15:30\",\"end\":\"16:30\",\"title\":\"Micro-Project\",\"description\":\"Simple Counter (State Practice)\"}],\"topics\":[\"Components (Building blocks of UI)\",\"JSX (HTML-like code in JavaScript)\",\"Props (Arguments passed to components)\",\"State (useState hook)\",\"Virtual DOM\"],\"milestones\":[\"Initialize a new React application using the terminal\",\"Create a custom component (e.g., <Header />) and render it in App.js\",\"Use useState to toggle a piece of text on/off\"],\"mainProject\":{\"title\":\"React Task Tracker\",\"description\":\"Build Task Tracker using React Components. Unlike Vanilla JS version, this uses reusable components and state management so deleting a task automatically updates UI without manually touching the DOM.\",\"folderStructure\":\"/react-task-tracker\\n  ├── package.json\\n  ├── public/\\n  └── src/\\n       ├── App.js\\n       ├── index.js\\n       ├── components/\\n            ├── Header.js\\n            ├── Tasks.js\\n            └── Task.js\",\"steps\":[\"Setup: Open terminal. Run npx create-react-app react-task-tracker (takes 2-5 mins)\",\"Cleanup: Go into src/. Delete App.test.js, logo.svg\",\"Start: Run npm start. Browser window opens with React logo\",\"Header Component: Create src/components/Header.js\",\"Code Header: const Header = ({ title }) => { return <header><h1>{title}</h1></header> }; export default Header;\",\"Use Header: In App.js import and render <Header title=\\\"Task Tracker\\\" />\",\"Global State: In App.js, import useState and create state with dummy tasks\",\"Tasks Component: Create components/Tasks.js that accepts tasks as prop\",\"Map Tasks: Use tasks.map() to render each task with key={task.id}\",\"Task Component: Create components/Task.js for individual task item\",\"Render List: In App.js, render <Tasks tasks={tasks} /> below Header\",\"Delete Function: In App.js, create deleteTask(id) using setTasks(tasks.filter())\",\"Pass Function Down: Pass onDelete={deleteTask} as prop to Tasks, then to Task\",\"Trigger Delete: In Task.js, add 'x' button with onClick={() => onDelete(task.id)}\"],\"keyConceptsUsed\":[\"Component Tree: App -> Tasks -> Task\",\"Prop Drilling: Passing data and functions down\",\"Lists & Keys: Using .map() with key prop\",\"Immutable State: Using setTasks() instead of tasks.push()\",\"One-Way Data Flow\"]},\"microProject\":{\"title\":\"The Counter App\",\"goal\":\"Master useState isolation\",\"durationMin\":30,\"steps\":[\"Create components/Counter.js file\",\"Create Counter component\",\"Initialize state: const [count, setCount] = useState(0)\",\"Return UI with <h1>Count: {count}</h1>\",\"Add button: <button onClick={() => setCount(count + 1)}>+</button>\",\"Add button: <button onClick={() => setCount(count - 1)}>-</button>\",\"Import and use <Counter /> in App.js\",\"Challenge: Add 2 separate <Counter /> components - notice they work independently\"]},\"testingChecklist\":[{\"description\":\"App loads on localhost:3000\",\"checked\":false},{\"description\":\"Header displays 'Task Tracker'\",\"checked\":false},{\"description\":\"List of dummy tasks appears\",\"checked\":false},{\"description\":\"Clicking 'x' on task removes it immediately\",\"checked\":false},{\"description\":\"No errors in Browser Console (F12)\",\"checked\":false},{\"description\":\"Counter: Clicking '+' increases number\",\"checked\":false},{\"description\":\"Counter: Clicking '-' decreases number\",\"checked\":false},{\"description\":\"Counter: Two counters work independently\",\"checked\":false}],\"debuggingGuide\":[{\"symptom\":\"Component is not defined\",\"fix\":\"Ensure you added import ComponentName from './path' at the top of file using it\"},{\"symptom\":\"Nothing renders or white screen\",\"fix\":\"Check terminal where npm start is running. Is there a syntax error? React crashes whole app on syntax errors\"},{\"symptom\":\"Adjacent JSX elements must be wrapped in an enclosing tag\",\"fix\":\"You tried to return two sibling elements. Wrap them in <div> or fragment <> ... </>\"},{\"symptom\":\"You type into input but nothing appears\",\"fix\":\"You set value={text} prop but forgot onChange handler. React inputs are controlled—must update state on every keystroke\"},{\"symptom\":\"Error: Objects are not valid as a React child\",\"fix\":\"You tried to render an object directly (e.g., <div>{user}</div>). Must render {user.name}\"}],\"selfTestQuestions\":[{\"question\":\"What command creates a new React app?\",\"answer\":\"npx create-react-app app-name (or npm create vite)\"},{\"question\":\"How do you pass data from a parent component to a child?\",\"answer\":\"Props\"},{\"question\":\"Why do you need className instead of class in JSX?\",\"answer\":\"Because 'class' is a reserved keyword in JavaScript\"},{\"question\":\"What hook do we use to save variables that change over time?\",\"answer\":\"useState\"}],\"javascriptConcept\":{\"name\":\"Destructuring (ES6)\",\"explanation\":\"Unpacking values from arrays or objects into distinct variables. Objects: const { name, age } = user; (instead of user.name). Arrays: const [count, setCount] = useState(0); (This is array destructuring!). Why it matters: React uses this everywhere (Props and Hooks).\"},\"revisionDrill\":{\"tasks\":[\"Look at App.js. Trace how the tasks array travels from App -> Tasks -> Task\",\"Write the syntax for importing React\",\"Write a basic functional component from memory\",\"Explain what 'One-Way Data Flow' means in React\"]},\"documentationStudy\":{\"resources\":[\"https://react.dev/learn/describing-the-ui\",\"https://react.dev/learn/adding-interactivity\"],\"focusPoints\":[\"Visualize how data flows down (parent to child via props)\",\"Why we never modify variables directly - must use setState\",\"Component composition and reusability\"]},\"practice\":{\"exercises\":[\"JSX: Create variable const name = 'John'. Return <h1> that says 'Hello, John' using curly braces\",\"Conditionals: Use ternary operator to display 'Logged In' if isLoggedIn is true, 'Guest' if false\",\"Events: Create button that logs 'Clicked!' to console when clicked\",\"Lists: Create array ['Red', 'Green', 'Blue']. Use .map() to render as <li> items\",\"Refactoring: Take component with hardcoded string and refactor to accept title prop\"],\"debugging\":[]},\"motivation\":\"Welcome to modern web development. React is what the pros use. It might feel weird to mix HTML and JS (JSX) at first, but once it clicks, you will never want to go back to Vanilla DOM manipulation.\",\"disciplineRules\":[\"Keep your components small. If a file is getting over 100 lines, ask: Can this be split into smaller component?\",\"Everything is a Component. Don't look at webpage as page; look as collection of boxes (Header box, Sidebar box, Content box)\",\"React errors can be scary (big red walls). Don't close tab. Read first line of error - it usually tells you exactly where typo is\"],\"notes\":\"\",\"endOfDaySummaryTemplate\":{\"achievements\":\"Built first React App; Mastered Props and State\",\"struggles\":\"\",\"tomorrowPlan\":\"\",\"completedTasks\":[],\"challengesFaced\":\"\",\"lessonsLearned\":\"\",\"tomorrowGoals\":[\"Finish Task Tracker (Forms, Build Process) and plan future career steps\"],\"todayBuilt\":\"\",\"todayLearned\":\"\",\"syntaxMemorized\":\"\"}},{\"dayNumber\":7,\"title\":\"React Forms & Deployment - Bootcamp Complete\",\"completed\":false,\"badge\":\"Bootcamp Graduate\",\"video\":{\"youtubeId\":\"ZxKM3DCV2kE\",\"timestamps\":[{\"label\":\"React Forms\",\"start\":52200,\"end\":54000,\"description\":\"Adding forms to React. Learn Controlled Components (linking inputs to state)\"},{\"label\":\"Data Flow & Lifting State\",\"start\":54000,\"end\":55500,\"description\":\"Send data up from child form to parent App. Implement Add Task functionality\"},{\"label\":\"Production & Deployment\",\"start\":55500,\"end\":57600,\"description\":\"Run npm run build to compile React app. Deploy to web (Netlify/Vercel)\"}]},\"schedule\":[{\"start\":\"09:00\",\"end\":\"10:30\",\"title\":\"Session 1: React Forms\",\"description\":\"Watch section on adding forms. Learn Controlled Components\"},{\"start\":\"10:30\",\"end\":\"10:45\",\"title\":\"Short Break\",\"description\":\"Coffee/Tea\"},{\"start\":\"10:45\",\"end\":\"12:15\",\"title\":\"Session 2: Data Flow & Lifting State\",\"description\":\"Learn to send data up from child to parent. Implement Add Task\"},{\"start\":\"12:15\",\"end\":\"13:00\",\"title\":\"Long Break\",\"description\":\"Lunch\"},{\"start\":\"13:00\",\"end\":\"14:00\",\"title\":\"Session 3: Production & Deployment\",\"description\":\"Learn build process and deployment to Netlify/Vercel\"},{\"start\":\"14:00\",\"end\":\"15:30\",\"title\":\"Main Project Build\",\"description\":\"React Task Tracker (Part 2: Forms & Final Polish)\"},{\"start\":\"15:30\",\"end\":\"16:30\",\"title\":\"Graduation Review\",\"description\":\"Review 7-day journey and create roadmap for backend (Node.js)\"}],\"topics\":[\"Controlled Components\",\"Lifting State Up\",\"Conditional Rendering\",\"Build Process (npm run build)\",\"Deployment (Netlify/Vercel)\"],\"milestones\":[\"Create a form that successfully adds a new item to state array\",\"Implement a button that toggles form visibility\",\"Deploy React app to a live URL\"],\"mainProject\":{\"title\":\"React Task Tracker - Part 2 (Final)\",\"description\":\"Finish the Task Tracker by building the Add Task Form. Type a task, select a date, click Save, and see it appear instantly. This completes the CRUD (Create, Read, Update, Delete) cycle on the client side.\",\"folderStructure\":\"/src/components\\n  ├── Header.js\\n  ├── Tasks.js\\n  ├── Task.js\\n  └── AddTask.js  <-- NEW\",\"steps\":[\"Create Component: Create src/components/AddTask.js\",\"Form UI: Return <form className=\\\"add-form\\\"> with form controls\",\"Add 3 inputs: Task (text), Day (text), Reminder (checkbox) inside div.form-control wrappers\",\"Submit button: <input type=\\\"submit\\\" value=\\\"Save Task\\\" />\",\"Component State: Import useState and create state for each input (text, day, reminder)\",\"Control Inputs: Bind inputs to state with value={text} and onChange handlers\",\"Checkbox binding: Use checked={reminder} and onChange with e.currentTarget.checked\",\"Handle Submit: Create onSubmit function with e.preventDefault()\",\"Validation: Check if(!text) { alert('Please add a task'); return; }\",\"Call Parent: onAdd({ text, day, reminder })\",\"Reset Form: Clear all state values after successful submit\",\"Link to App: In App.js, create addTask(task) function\",\"Generate ID: const id = Math.floor(Math.random() * 10000) + 1\",\"Add to State: setTasks([...tasks, { id, ...task }])\",\"Render Component: Add <AddTask onAdd={addTask} /> above Tasks component\",\"Toggle Visibility: Add state showAddTask and conditional rendering {showAddTask && <AddTask />}\",\"Build: Run npm run build to create production-ready files\"],\"keyConceptsUsed\":[\"Controlled Inputs: Input value driven by React State\",\"onSubmit Event: Intercepting browser's default form submission\",\"Spread Operator (...tasks): Adding to array immutably\",\"Short-circuit Evaluation (&&): Conditional rendering in JSX\",\"Production Build: Optimized static files for deployment\"]},\"microProject\":{\"title\":\"React Theme Toggler\",\"goal\":\"Practice Conditional Styling\",\"durationMin\":30,\"steps\":[\"Create components/ThemeToggle.js\",\"State: const [darkMode, setDarkMode] = useState(false)\",\"Return a div wrapping your content\",\"Style Logic: className={darkMode ? 'dark-mode' : 'light-mode'}\",\"CSS: Define .dark-mode { background: #333; color: white; } and .light-mode\",\"Add button: <button onClick={() => setDarkMode(!darkMode)}>Toggle Theme</button>\"]},\"testingChecklist\":[{\"description\":\"Typing in inputs updates the text (you can see it typing)\",\"checked\":false},{\"description\":\"Clicking 'Save Task' adds new task to bottom of list\",\"checked\":false},{\"description\":\"Form clears after saving\",\"checked\":false},{\"description\":\"Reminder checkbox works correctly\",\"checked\":false},{\"description\":\"Add button in header hides/shows form\",\"checked\":false},{\"description\":\"Theme Toggler: Clicking button instantly inverts colors\",\"checked\":false}],\"debuggingGuide\":[{\"symptom\":\"Typing in input does nothing\",\"fix\":\"You forgot onChange handler. React inputs are read-only without it\"},{\"symptom\":\"Page refreshes when I click Save\",\"fix\":\"You missed e.preventDefault() in submit handler\"},{\"symptom\":\"onAdd is not a function\",\"fix\":\"Check App.js - did you pass prop? <AddTask onAdd={addTask} />. Check AddTask.js - did you accept prop?\"},{\"symptom\":\"Warning: Each child in list should have unique 'key' prop\",\"fix\":\"In map loop in Tasks.js, add key={task.id} to parent element being returned\"},{\"symptom\":\"Too many re-renders. React limits renders to prevent infinite loop\",\"fix\":\"You called function immediately in event: onClick={doSomething()} instead of onClick={() => doSomething()}\"}],\"selfTestQuestions\":[{\"question\":\"What does e.preventDefault() do in a form?\",\"answer\":\"Prevents the browser from refreshing the page\"},{\"question\":\"How do you hide an element in JSX if a variable is false?\",\"answer\":\"{variable && <Element />}\"},{\"question\":\"What command builds the app for production?\",\"answer\":\"npm run build\"},{\"question\":\"Why can't we just do tasks.push(newTask)?\",\"answer\":\"State is immutable. We must create a new array using [...tasks, newTask] and set it\"}],\"javascriptConcept\":{\"name\":\"The Full Stack Picture (The Next Step)\",\"explanation\":\"You have mastered the Frontend (HTML/CSS/JS/React). Frontend: What the user sees (Browser). Backend: Where the data lives (Server/Database). API: The bridge. Your React app uses fetch() to talk to Backend. Node.js: JavaScript running on Server. MongoDB: Database that stores data like JSON documents. MERN Stack: MongoDB, Express, React, Node. You have conquered the 'R'. The 'M-E-N' is your next journey.\"},\"revisionDrill\":{\"tasks\":[\"Look at completed Task Tracker. You started Day 1 with blank text file. You now have deployed, interactive React application\",\"Explain entire flow: User clicks Save -> Function runs -> State updates -> DOM re-renders\",\"List the 7 technologies touched this week (HTML, CSS, Git, JS, DOM, JSON, React)\"]},\"documentationStudy\":{\"resources\":[\"https://react.dev/learn/sharing-state-between-components\",\"https://docs.netlify.com/get-started/\",\"https://vercel.com/docs\"],\"focusPoints\":[\"Visualize how child components communicate with parents via callback functions\",\"The concept of Static Site Generation vs Client Side Rendering\",\"Deployment workflow from local to production\"]},\"practice\":{\"exercises\":[\"Forms: Create React input that only accepts numbers (prevents typing letters)\",\"Logic: Write function using filter to remove all tasks where reminder is true\",\"Ternary: Write JSX line that renders 'Admin' if user.role === 'admin', otherwise 'User'\",\"Refactoring: Add comment to addTask function: // TODO: Replace with server response ID\"],\"debugging\":[]},\"motivation\":\"You did it. You survived 7 days of intense study. You moved from 'Hello World' to 'React App Deployed'. Most people quit on Day 3. You are now part of the minority who builds things.\",\"disciplineRules\":[\"Do not stop here. Coding is a muscle. If you take week off, you will forget 50%. Code for 20 minutes tomorrow\",\"I am a developer. I don't know everything, but I know how to learn anything\",\"Star the GitHub repository. Bookmark React Docs. Plan next Monday to start Backend section\"],\"notes\":\"\",\"endOfDaySummaryTemplate\":{\"achievements\":\"COMPLETED THE 7-DAY BOOTCAMP. Deployed a React Application\",\"struggles\":\"\",\"tomorrowPlan\":\"\",\"completedTasks\":[],\"challengesFaced\":\"\",\"lessonsLearned\":\"\",\"tomorrowGoals\":[\"Continue video from hour 16:00:00 to learn Node.js, Express, and MongoDB\",\"Connect React Task Tracker to real database so tasks don't vanish on refresh\"],\"todayBuilt\":\"\",\"todayLearned\":\"\",\"syntaxMemorized\":\"\"}},{\"dayNumber\":8,\"title\":\"Node.js Fundamentals & HTTP Server\",\"completed\":false,\"badge\":\"Backend Developer\",\"video\":{\"youtubeId\":\"ZxKM3DCV2kE\",\"timestamps\":[{\"label\":\"Node.js Basics\",\"start\":57600,\"end\":59400,\"description\":\"Introduction to Node.js runtime. Global Object vs Window, process object\"},{\"label\":\"Core Modules\",\"start\":59400,\"end\":61500,\"description\":\"Built-in modules: path (file paths), fs (file system), os (operating system info)\"},{\"label\":\"NPM & package.json\",\"start\":61500,\"end\":62700,\"description\":\"Learn npm, initialize project (npm init), install packages, dependencies vs devDependencies\"},{\"label\":\"HTTP Server from Scratch\",\"start\":62700,\"end\":64800,\"description\":\"Building web server with core HTTP module before using frameworks\"}]},\"schedule\":[{\"start\":\"09:00\",\"end\":\"10:30\",\"title\":\"Session 1: Node.js Basics\",\"description\":\"Watch introduction to Node.js runtime, Global Object, and process\"},{\"start\":\"10:30\",\"end\":\"10:45\",\"title\":\"Short Break\",\"description\":\"Stretch\"},{\"start\":\"10:45\",\"end\":\"12:15\",\"title\":\"Session 2: Core Modules\",\"description\":\"Learn path, fs (file system), and os modules\"},{\"start\":\"12:15\",\"end\":\"13:00\",\"title\":\"Long Break\",\"description\":\"Lunch\"},{\"start\":\"13:00\",\"end\":\"14:00\",\"title\":\"Session 3: NPM & package.json\",\"description\":\"Learn npm, npm init, installing packages\"},{\"start\":\"14:00\",\"end\":\"15:30\",\"title\":\"Main Project Build\",\"description\":\"The Pure Node Server (No Frameworks)\"},{\"start\":\"15:30\",\"end\":\"16:30\",\"title\":\"Micro-Project\",\"description\":\"System Monitor Script (Using os module)\"}],\"topics\":[\"Runtime Environment (Running .js in terminal)\",\"Modules (module.exports and require)\",\"File System (fs)\",\"NPM (Node Package Manager)\",\"HTTP Module (Creating web server)\"],\"milestones\":[\"Run a JavaScript file from terminal without browser\",\"Create a script that writes a text file to hard drive\",\"Launch local server that responds 'Hello World' at localhost:5000\"],\"mainProject\":{\"title\":\"Pure Node.js Web Server\",\"description\":\"Build a server using core HTTP module (Hard Mode) before using Express tomorrow. Server serves different HTML pages based on URL and handles 404 errors.\",\"folderStructure\":\"/node-server-day8\\n  ├── public/\\n  │    ├── index.html\\n  │    ├── about.html\\n  │    └── 404.html\\n  ├── server.js\\n  └── package.json\",\"steps\":[\"Setup: Create folder node-server-day8. Open in VS Code\",\"Init: Run npm init -y to create package.json with defaults\",\"HTML Files: Create public folder with index.html, about.html, 404.html\",\"Create server.js file in root\",\"Import Modules: const http = require('http'); const fs = require('fs'); const path = require('path');\",\"Create Server: const server = http.createServer((req, res) => { console.log(req.url); });\",\"Determine File Path: let filePath = path.join(__dirname, 'public', req.url === '/' ? 'index.html' : req.url);\",\"Extension Handling: if (path.extname(filePath) === '') filePath += '.html';\",\"Read File: Use fs.readFile(filePath, callback) to read the file\",\"Error Handling: Check for ENOENT (file not found) and serve 404.html\",\"Success Response: res.writeHead(200, { 'Content-Type': 'text/html' }); res.end(content);\",\"404 Response: res.writeHead(404); serve 404.html\",\"500 Response: Handle server errors with res.writeHead(500)\",\"Listen: const PORT = process.env.PORT || 5000; server.listen(PORT, callback)\",\"Run: node server.js in terminal\",\"Test: Visit http://localhost:5000, /about, and /random (404)\"],\"keyConceptsUsed\":[\"CommonJS Modules: Using require() instead of import\",\"Asynchronous Callbacks: fs.readFile with callback\",\"Request/Response Cycle: req in, res out\",\"Status Codes: 200 (OK), 404 (Not Found), 500 (Server Error)\",\"Path Manipulation: Cross-platform file paths\"]},\"microProject\":{\"title\":\"System Monitor Script\",\"goal\":\"Practice os module and writing files\",\"durationMin\":30,\"steps\":[\"Create monitor.js file\",\"Require os and fs modules\",\"Gather info: os.type(), os.uptime(), os.totalmem(), os.freemem()\",\"Create log message string using template literals\",\"Write to file: fs.writeFile('logs.txt', message, callback)\",\"Run: node monitor.js\",\"Check logs.txt for computer stats\",\"Bonus: Use fs.appendFile to keep history instead of overwriting\"]},\"testingChecklist\":[{\"description\":\"Visiting localhost:5000 loads Home HTML\",\"checked\":false},{\"description\":\"Visiting localhost:5000/about loads About HTML\",\"checked\":false},{\"description\":\"Visiting localhost:5000/xyz loads 404 HTML\",\"checked\":false},{\"description\":\"Terminal logs requested URL on every refresh\",\"checked\":false},{\"description\":\"System Monitor: Running script creates logs.txt\",\"checked\":false},{\"description\":\"System Monitor: File contains system information\",\"checked\":false}],\"debuggingGuide\":[{\"symptom\":\"Address already in use\",\"fix\":\"Another server is running. Kill terminal (Ctrl+C) or change PORT to 5001\"},{\"symptom\":\"Changes to code don't show up\",\"fix\":\"Node doesn't auto-restart. Stop server (Ctrl+C) and run node server.js again. Or install nodemon\"},{\"symptom\":\"ENOENT error in console\",\"fix\":\"Error No Entry (File not found). Check path.join logic. Is public folder named correctly?\"},{\"symptom\":\"ReferenceError: window is not defined\",\"fix\":\"You're using browser variables in Node. Remove window or document references. Node has no DOM\"},{\"symptom\":\"SyntaxError: Cannot use import statement outside a module\",\"fix\":\"You used import (ES6) but Node defaults to CommonJS (require). Stick to require or add type: module to package.json\"}],\"selfTestQuestions\":[{\"question\":\"What is the command to initialize a package.json?\",\"answer\":\"npm init (or npm init -y)\"},{\"question\":\"Which module do you use to work with file paths across Windows/Mac?\",\"answer\":\"path module\"},{\"question\":\"How do you stop a running Node server in the terminal?\",\"answer\":\"Ctrl + C\"},{\"question\":\"What is module.exports used for?\",\"answer\":\"To expose functions/variables from one file to be used in another\"}],\"javascriptConcept\":{\"name\":\"The Call Stack vs. The Event Loop (Node Context)\",\"explanation\":\"Node is Single-Threaded (can only do one math calculation at a time). However, it is Non-Blocking. When it sees fs.readFile (loading 1GB file), it offloads task to system kernel and keeps running next line. When file is ready, callback goes to Queue, and Event Loop pushes it back onto stack. Why it matters: This is why Node is fast for I/O (Database/File) but bad for Video Processing (CPU).\"},\"revisionDrill\":{\"tasks\":[\"Open package.json. Look at dependencies. What is listed? (Likely nothing yet, or nodemon)\",\"Write basic http.createServer skeleton from memory\",\"Explain difference between client (Browser) and server (Node)\",\"What happens if you change code while node server.js is running? (Nothing, until restart)\"]},\"documentationStudy\":{\"resources\":[\"https://nodejs.org/en/docs/guides/anatomy-of-an-http-transaction/\",\"https://nodejs.org/api/fs.html\"],\"focusPoints\":[\"Visualize how Node handles requests single-threadedly\",\"Difference between Blocking (fs.readFileSync) and Non-Blocking (fs.readFile). Always use Non-Blocking in servers\"]},\"practice\":{\"exercises\":[\"Module Export: Create math.js. Export function add(a,b). In index.js, require it and log add(2,2)\",\"Path: Use path.extname('index.html') to extract .html\",\"FS: Write script that creates folder named test_folder (Hint: fs.mkdir)\",\"Events: (Bonus) Use EventEmitter. Create event 'greet' that logs Hello. Emit it\",\"Refactoring: Use fs.promises with await fs.writeFile() inside async function\"],\"debugging\":[]},\"motivation\":\"Today you left the browser. You are no longer just painting pixels; you are controlling the machine. The terminal is your cockpit. It feels dark and text-heavy, but this is where the real power lives.\",\"disciplineRules\":[\"Do not fear the Terminal. Stop using mouse to create folders. Use mkdir, cd, touch. Get comfortable with command line\",\"The browser is just one client. My Node code can serve browsers, mobile apps, or smart fridges. I am building the source of truth\",\"Run server, stop it, restart it 10 times until muscle memory of Ctrl+C -> Up Arrow -> Enter is automatic\"],\"notes\":\"\",\"endOfDaySummaryTemplate\":{\"achievements\":\"Built first backend server; Mastered File I/O\",\"struggles\":\"\",\"tomorrowPlan\":\"\",\"completedTasks\":[],\"challengesFaced\":\"\",\"lessonsLearned\":\"\",\"tomorrowGoals\":[\"Easy Mode: Introduce Express.js which turns 50 lines of server code into 5 lines\"],\"todayBuilt\":\"\",\"todayLearned\":\"\",\"syntaxMemorized\":\"\"}},{\"dayNumber\":9,\"title\":\"Express.js & REST API Development\",\"completed\":false,\"badge\":\"API Architect\",\"video\":{\"youtubeId\":\"ZxKM3DCV2kE\",\"timestamps\":[{\"label\":\"Express Basics\",\"start\":64800,\"end\":66600,\"description\":\"Introduction to Express.js framework. Install express. Create server in 5 lines vs yesterday's 50\"},{\"label\":\"Routing & Methods\",\"start\":66600,\"end\":68700,\"description\":\"RESTful routing (app.get, app.post, app.delete). Handle URL parameters (/users/:id)\"},{\"label\":\"Middleware & Body Parsing\",\"start\":68700,\"end\":70200,\"description\":\"Most important Express concept. Learn app.use(), express.json(), reading client data\"},{\"label\":\"Building REST APIs\",\"start\":70200,\"end\":72900,\"description\":\"Creating complete REST API with GET, POST, DELETE endpoints\"}]},\"schedule\":[{\"start\":\"09:00\",\"end\":\"10:30\",\"title\":\"Session 1: Express Basics\",\"description\":\"Watch introduction to Express.js. Learn why we use frameworks\"},{\"start\":\"10:30\",\"end\":\"10:45\",\"title\":\"Short Break\",\"description\":\"Refresh\"},{\"start\":\"10:45\",\"end\":\"12:15\",\"title\":\"Session 2: Routing & Methods\",\"description\":\"Learn RESTful routing and URL parameters\"},{\"start\":\"12:15\",\"end\":\"13:00\",\"title\":\"Long Break\",\"description\":\"Lunch\"},{\"start\":\"13:00\",\"end\":\"14:00\",\"title\":\"Session 3: Middleware & Body Parsing\",\"description\":\"Learn app.use(), express.json(), and how to read client data\"},{\"start\":\"14:00\",\"end\":\"15:30\",\"title\":\"Main Project Build\",\"description\":\"Task Tracker API (Backend for React App)\"},{\"start\":\"15:30\",\"end\":\"16:30\",\"title\":\"Micro-Project\",\"description\":\"Simple Request Logger (Middleware Practice)\"}],\"topics\":[\"Express Framework\",\"REST API Standards\",\"Request Params (req.params)\",\"Request Body (req.body)\",\"Middleware (app.use)\"],\"milestones\":[\"Launch Express server using nodemon\",\"Send JSON response to browser\",\"Use API Testing tool (Postman/Thunder Client) to send POST request\"],\"mainProject\":{\"title\":\"Task Tracker API\",\"description\":\"Build the backend API that will power your React frontend. Create endpoints to Get, Add, and Delete tasks. Store data in Array (In-Memory Database) today, ready to swap for MongoDB tomorrow.\",\"folderStructure\":\"/task-tracker-backend\\n  ├── package.json\\n  └── server.js\",\"steps\":[\"Setup: Create folder task-tracker-backend. Run npm init -y\",\"Install: Run npm install express and npm install -D nodemon\",\"Scripts: In package.json, add dev: nodemon server.js\",\"Create server.js file\",\"Import Express: const express = require('express'); const app = express();\",\"Add Middleware: app.use(express.json()); // CRITICAL for POST requests\",\"Mock Database: Create tasks array with sample data\",\"Route 1 - GET All: app.get('/tasks', (req, res) => { res.json(tasks); })\",\"Route 2 - GET Single: app.get('/tasks/:id') with find() and 404 handling\",\"Route 3 - CREATE: app.post('/tasks') with req.body and generate ID\",\"Route 4 - DELETE: app.delete('/tasks/:id') with filter()\",\"Listen: app.listen(PORT, callback)\",\"Test with Postman/Thunder Client: GET, POST, DELETE\",\"Run: npm run dev to start with nodemon\"],\"keyConceptsUsed\":[\"express.json(): Middleware to parse JSON bodies\",\"res.json(): Auto-sets Content-Type and stringifies\",\"req.params: Grabbing :id from URL\",\"req.body: Grabbing data from POST request\",\"REST API patterns: GET /tasks, POST /tasks, DELETE /tasks/:id\"]},\"microProject\":{\"title\":\"Simple Request Logger\",\"goal\":\"Understand Middleware\",\"durationMin\":30,\"steps\":[\"Create logger.js file\",\"Write logger function with (req, res, next) parameters\",\"Log: console.log(`${req.method} request to ${req.protocol}://${req.get('host')}${req.originalUrl}`)\",\"Call next() to pass to next middleware/route\",\"Export: module.exports = logger\",\"Import in server.js\",\"Use: app.use(logger)\",\"Make requests and watch terminal populate with logs\"]},\"testingChecklist\":[{\"description\":\"Server starts without errors\",\"checked\":false},{\"description\":\"Visiting /tasks in browser shows JSON array\",\"checked\":false},{\"description\":\"POST request adds task to array (verify with GET)\",\"checked\":false},{\"description\":\"DELETE request removes item\",\"checked\":false},{\"description\":\"Logger: Every refresh creates log in terminal\",\"checked\":false}],\"debuggingGuide\":[{\"symptom\":\"req.body is undefined or empty on POST\",\"fix\":\"You missed app.use(express.json()) at top of file. Without this, Express ignores body data\"},{\"symptom\":\"Cannot GET /\",\"fix\":\"We didn't define root route (/). We defined /tasks. Go to localhost:5000/tasks\"},{\"symptom\":\"Changes disappear when server restarts\",\"fix\":\"Normal! Using variable (let tasks) to store data. RAM resets when program stops. Tomorrow (MongoDB) fixes this\"},{\"symptom\":\"POST request hangs forever and times out\",\"fix\":\"You forgot to send response (res.send or res.json) inside route. Server is waiting for you to finish\"},{\"symptom\":\"TypeError: Cannot read property 'id' of undefined\",\"fix\":\"Accessing property on object that doesn't exist. Check your array find logic\"}],\"selfTestQuestions\":[{\"question\":\"What is the difference between req.params and req.query?\",\"answer\":\"params: URL segments (/users/:id); query: URL variables (/users?id=1)\"},{\"question\":\"Why do we need app.use(express.json())?\",\"answer\":\"To parse incoming JSON payloads (body) into JavaScript objects\"},{\"question\":\"Which HTTP method is used to update data?\",\"answer\":\"PUT (replace) or PATCH (partial update)\"},{\"question\":\"How do you start an Express server listening for requests?\",\"answer\":\"app.listen(PORT)\"}],\"javascriptConcept\":{\"name\":\"Middleware\",\"explanation\":\"Express is essentially a chain of functions called Middleware. Request comes in. Middleware 1: Logs request, calls next(). Middleware 2: Checks authentication, calls next(). Middleware 3: Parses Body (JSON), calls next(). Route Handler: Finds data and sends res.send(). Analogy: An assembly line in a factory.\"},\"revisionDrill\":{\"tasks\":[\"Compare Day 8's server.js (Pure Node) with Day 9's (Express). Note how much boilerplate Express removed\",\"Write basic Express server setup from memory\",\"Write GET route that sends back an object\",\"Explain what 404 vs 500 vs 200 means\"]},\"documentationStudy\":{\"resources\":[\"https://expressjs.com/en/starter/hello-world.html\",\"https://expressjs.com/en/starter/basic-routing.html\",\"https://expressjs.com/en/guide/writing-middleware.html\"],\"focusPoints\":[\"Order of middleware matters (If logger after route, it might never run)\",\"The concept of next() (Passing baton to next runner in relay race)\"]},\"practice\":{\"exercises\":[\"Routing: Create route /api/status that returns { status: 'Active', time: [Current Date] }\",\"Params: Create route /hello/:name that returns Hello, [Name]!\",\"Query Strings: Create route /search that logs req.query.q (Access via /search?q=javascript)\",\"Refactoring: Move routes into separate folder routes/tasks.js using express.Router()\"],\"debugging\":[]},\"motivation\":\"Today you built an API. This is exactly how Twitter, Instagram, and Facebook work. They have a database, and they have endpoints (URLs) that their apps talk to. You are building the engine of the internet.\",\"disciplineRules\":[\"Do not skip Postman/Thunder Client step. You cannot be backend developer if you rely only on browser. Browsers mainly do GET requests\",\"I am not just serving files anymore. I am serving Logic and Data\",\"Successfully perform one of each: GET, POST, DELETE using your testing tool\"],\"notes\":\"\",\"endOfDaySummaryTemplate\":{\"achievements\":\"Built a REST API; Mastered Routing and Middleware\",\"struggles\":\"\",\"tomorrowPlan\":\"\",\"completedTasks\":[],\"challengesFaced\":\"\",\"lessonsLearned\":\"\",\"tomorrowGoals\":[\"The M in MERN: Replace temporary array with MongoDB, a permanent database in the cloud\"],\"todayBuilt\":\"\",\"todayLearned\":\"\",\"syntaxMemorized\":\"\"}},{\"dayNumber\":10,\"title\":\"MongoDB & Database Persistence\",\"completed\":false,\"badge\":\"Database Master\",\"video\":{\"youtubeId\":\"ZxKM3DCV2kE\",\"timestamps\":[{\"label\":\"MongoDB & Atlas\",\"start\":72900,\"end\":74700,\"description\":\"Introduction to MongoDB. Sign up for Atlas (Cloud Database). Create Cluster, Database User, IP access\"},{\"label\":\"Mongoose & Schemas\",\"start\":74700,\"end\":76800,\"description\":\"Learn Mongoose library. Understand Schemas (data blueprints) and Models\"},{\"label\":\"Environment Variables\",\"start\":76800,\"end\":77700,\"description\":\"Security first. Use .env files to hide database password\"},{\"label\":\"Database Integration\",\"start\":77700,\"end\":79800,\"description\":\"Refactor API to use persistent database storage\"}]},\"schedule\":[{\"start\":\"09:00\",\"end\":\"10:30\",\"title\":\"Session 1: MongoDB & Atlas\",\"description\":\"Watch MongoDB section. Sign up for Atlas and create cluster\"},{\"start\":\"10:30\",\"end\":\"10:45\",\"title\":\"Short Break\",\"description\":\"Walk around\"},{\"start\":\"10:45\",\"end\":\"12:15\",\"title\":\"Session 2: Mongoose & Schemas\",\"description\":\"Learn Mongoose ODM. Understand Schemas and Models\"},{\"start\":\"12:15\",\"end\":\"13:00\",\"title\":\"Long Break\",\"description\":\"Lunch\"},{\"start\":\"13:00\",\"end\":\"14:00\",\"title\":\"Session 3: Environment Variables\",\"description\":\"Learn .env files for security and configuration\"},{\"start\":\"14:00\",\"end\":\"15:30\",\"title\":\"Main Project Build\",\"description\":\"Task Tracker API (Refactor to Database)\"},{\"start\":\"15:30\",\"end\":\"16:30\",\"title\":\"Micro-Project\",\"description\":\"Database Seeder (Fill DB with test data)\"}],\"topics\":[\"NoSQL Databases (JSON-like documents)\",\"MongoDB Atlas (Cloud database service)\",\"Mongoose ODM (Object Data Modeling)\",\"Environment Variables (dotenv)\",\"Async Database Calls (Promises)\"],\"milestones\":[\"Obtain valid MongoDB Connection String (mongodb+srv://...)\",\"Connect Express Server to Database successfully\",\"Save task to database and see it in Atlas Dashboard\"],\"mainProject\":{\"title\":\"Task Tracker API - Database Integration\",\"description\":\"Upgrade Task Tracker API from Day 9. Replace temporary array storage with MongoDB persistence. Data now survives server restarts.\",\"folderStructure\":\"/task-tracker-backend\\n  ├── config/\\n  │    └── db.js       <-- NEW (Database connection)\\n  ├── models/\\n  │    └── Task.js     <-- NEW (Data Blueprint)\\n  ├── .env             <-- NEW (Secrets file)\\n  ├── package.json\\n  └── server.js\",\"steps\":[\"Cloud Setup: Go to MongoDB Atlas, create free account, build Shared Cluster\",\"Security: Create database user (username/password), whitelist IP address\",\"Connect: Get connection string from Atlas dashboard\",\"Install: npm install mongoose dotenv\",\"Env Config: Create .env file with MONGO_URI=mongodb+srv://...\",\"DB Connection: Create config/db.js with mongoose.connect() logic\",\"Connect Server: Add require('dotenv').config() at top of server.js\",\"Import connectDB: const connectDB = require('./config/db')\",\"Call connectDB(): Before app.listen()\",\"Test: Run server, should see MongoDB Connected message\",\"Create Schema: Create models/Task.js with mongoose.Schema()\",\"Define fields: text (String, required), day (String, required), reminder (Boolean, default: false)\",\"Export Model: module.exports = mongoose.model('Task', TaskSchema)\",\"Import Model: In server.js, const Task = require('./models/Task')\",\"Refactor GET: Use await Task.find() instead of array\",\"Refactor POST: Use await Task.create() to save to database\",\"Test with Postman: POST to create, GET to retrieve, check Atlas dashboard\"],\"keyConceptsUsed\":[\"Mongoose Schema: Defines data structure\",\"Environment Variables: .env keeps passwords out of GitHub\",\"Async Database Calls: await Task.find()\",\"Atlas: Database as a Service (DBaaS)\",\"Data Persistence: Survives server restarts\"]},\"microProject\":{\"title\":\"Database Seeder\",\"goal\":\"Automate data entry\",\"durationMin\":30,\"steps\":[\"Create seeder.js in root folder\",\"Import mongoose, dotenv, and Task model\",\"Connect to DB (copy logic from db.js)\",\"Create array of dummy tasks\",\"Create importData function\",\"Clear old data: await Task.deleteMany()\",\"Insert new data: await Task.insertMany(dummyTasks)\",\"Log success and exit: console.log('Data Imported!'); process.exit()\",\"Run: node seeder.js\",\"Check Atlas dashboard for populated data\"]},\"testingChecklist\":[{\"description\":\"Server connects to Mongo without crashing\",\"checked\":false},{\"description\":\".env file created and contains URI\",\"checked\":false},{\"description\":\"POST request adds document to Atlas Collection\",\"checked\":false},{\"description\":\"GET request retrieves that document\",\"checked\":false},{\"description\":\"Data persists after stopping and restarting server (Ctrl+C)\",\"checked\":false},{\"description\":\"Seeder: Running script fills database with array\",\"checked\":false}],\"debuggingGuide\":[{\"symptom\":\"MongoParseError: Invalid connection string\",\"fix\":\"You forgot to replace <password> with actual password, or password has special characters needing URL encoding\"},{\"symptom\":\"MongooseError: Operation tasks.insertOne() buffering timed out\",\"fix\":\"Your IP address not whitelisted in Atlas. Go to Network Access -> Add IP Address -> Add Current IP\"},{\"symptom\":\"process.env.MONGO_URI is undefined\",\"fix\":\"Did you put require('dotenv').config() at very top of server.js? Is file named exactly .env?\"},{\"symptom\":\"DeprecationWarning regarding Mongo connection options\",\"fix\":\"Mongoose 6+ fixed most defaults. Read warning - usually not needed in modern versions\"},{\"symptom\":\"You save data, but when you fetch it, field is missing\",\"fix\":\"Check your Schema. If field not defined in models/Task.js, Mongoose ignores it even if sent in POST\"}],\"selfTestQuestions\":[{\"question\":\"What is the difference between a Relational DB (SQL) and MongoDB (NoSQL)?\",\"answer\":\"SQL uses tables/rows (structured); NoSQL uses collections/documents (flexible)\"},{\"question\":\"What is the purpose of the .env file?\",\"answer\":\"To store sensitive configuration (API keys, DB passwords) outside the codebase\"},{\"question\":\"Which Mongoose method retrieves all documents from a collection?\",\"answer\":\".find() (with no arguments)\"},{\"question\":\"Why is await necessary when calling Task.create()?\",\"answer\":\"Because database operations take time (asynchronous). We must wait for save to complete\"}],\"javascriptConcept\":{\"name\":\"Environment Variables (process.env)\",\"explanation\":\"When you deploy code to cloud (Heroku/Render), you don't upload .env file. Instead, you set variables in Cloud Provider's dashboard. Node.js accesses computer's environment via global process.env object. dotenv library mimics this locally by reading .env file and injecting variables into process.env.\"},\"revisionDrill\":{\"tasks\":[\"Go to MongoDB Atlas. Look at Cluster. Click Collections. See actual data in cloud\",\"Write line of code to import Mongoose\",\"Write basic Schema definition\",\"Explain why we should never commit .env to GitHub\"]},\"documentationStudy\":{\"resources\":[\"https://mongoosejs.com/docs/index.html\",\"https://mongoosejs.com/docs/guide.html\",\"https://mongoosejs.com/docs/models.html\"],\"focusPoints\":[\"Relationship: Schema (Blueprint) -> Model (Constructor) -> Document (Instance)\",\"Why we use process.exit() in scripts (to kill Node process when done)\"]},\"practice\":{\"exercises\":[\"Destructuring: Replace req.body.text with const { text, day, reminder } = req.body\",\"Mongoose: Write query to find task where text is exactly 'Doctor Appointment'\",\"Logic: Write function that connects to Mongo, waits 5 seconds, then disconnects\",\"Refactoring: Move route logic to controllers/taskController.js (MVC pattern)\"],\"debugging\":[]},\"motivation\":\"You just connected a brain to a memory. Your application now remembers things. This is the difference between a calculator (resets when off) and a notebook (keeps information). You are building real software.\",\"disciplineRules\":[\"Security hygiene starts today. Never hardcode passwords in server.js. Use .env. If you push password to GitHub, bots find it in seconds\",\"My data lives in cloud now. My code is just gatekeeper that allows users to access data securely\",\"Successfully connect to database 3 times (stop server, restart) to ensure connection logic is robust\"],\"notes\":\"\",\"endOfDaySummaryTemplate\":{\"achievements\":\"Connected Node.js to MongoDB Atlas; Implemented Persistent CRUD\",\"struggles\":\"\",\"tomorrowPlan\":\"\",\"completedTasks\":[],\"challengesFaced\":\"\",\"lessonsLearned\":\"\",\"tomorrowGoals\":[\"Bridge the gap: Connect Frontend (React Task Tracker from Day 7) to Backend (Node API). The Full Stack comes together\"],\"todayBuilt\":\"\",\"todayLearned\":\"\",\"syntaxMemorized\":\"\"}},{\"dayNumber\":11,\"title\":\"Full Stack Integration - MERN Complete\",\"completed\":false,\"badge\":\"Full Stack Master\",\"video\":{\"youtubeId\":\"ZxKM3DCV2kE\",\"timestamps\":[{\"label\":\"Full Stack Setup\",\"start\":73800,\"end\":74400,\"description\":\"Integrating Frontend and Backend. Learn concurrently (running two servers) and cors package\"},{\"label\":\"React + API - GET\",\"start\":74400,\"end\":75000,\"description\":\"Use useEffect in React to fetch data from Node server. Replace hardcoded array with real database data\"},{\"label\":\"React + API - POST/DELETE\",\"start\":75000,\"end\":75600,\"description\":\"Update Add Task and Delete Task functions in React to talk to server\"}]},\"schedule\":[{\"start\":\"09:00\",\"end\":\"10:30\",\"title\":\"Session 1: Full Stack Setup\",\"description\":\"Watch section on integrating Frontend and Backend. Learn concurrently and cors\"},{\"start\":\"10:30\",\"end\":\"10:45\",\"title\":\"Short Break\",\"description\":\"Hydrate\"},{\"start\":\"10:45\",\"end\":\"12:15\",\"title\":\"Session 2: React + API - GET\",\"description\":\"Use useEffect to fetch data from Node server when page loads\"},{\"start\":\"12:15\",\"end\":\"13:00\",\"title\":\"Long Break\",\"description\":\"Lunch\"},{\"start\":\"13:00\",\"end\":\"14:00\",\"title\":\"Session 3: React + API - POST/DELETE\",\"description\":\"Update Add Task and Delete Task to talk to server\"},{\"start\":\"14:00\",\"end\":\"15:30\",\"title\":\"Main Project Build\",\"description\":\"The Full Stack Task Tracker (The Merge)\"},{\"start\":\"15:30\",\"end\":\"16:30\",\"title\":\"Micro-Project\",\"description\":\"The Loading Spinner (Handling async UI states)\"}],\"topics\":[\"Full Stack Architecture (React-Node-Mongo)\",\"CORS (Cross-Origin Resource Sharing)\",\"useEffect Hook\",\"concurrently (Running multiple servers)\",\"Async/Await in React\"],\"milestones\":[\"Run both React and Node servers simultaneously from single terminal\",\"See MongoDB data appear on React screen\",\"Add task in React form and verify in MongoDB Atlas dashboard\"],\"mainProject\":{\"title\":\"The Full Stack Task Tracker - Complete MERN Application\",\"description\":\"Merge React Task Tracker (Day 7) with Node/Mongo API (Day 10). Build complete professional application where data persists forever. React talks to Express talks to MongoDB.\",\"folderStructure\":\"/fullstack-app\\n  ├── /frontend (React code from Day 7)\\n  └── /backend  (Node code from Day 10)\",\"steps\":[\"Phase 1 - Backend Prep: Open Day 10 task-tracker-backend\",\"Install CORS: Run npm install cors\",\"Use CORS: In server.js add const cors = require('cors'); app.use(cors());\",\"Test Backend: Ensure backend running (npm run dev)\",\"Phase 2 - Frontend GET: Open Day 7 react-task-tracker\",\"Import useEffect: import { useState, useEffect } from 'react'\",\"Create fetchTasks: async function that fetches from http://localhost:5000/tasks\",\"Add useEffect: Call fetchTasks on component mount with empty dependency array []\",\"Initialize State Empty: Change useState([...]) to useState([])\",\"Test: Start React (npm start), should see MongoDB tasks appear\",\"Phase 3 - Frontend POST: Update addTask to fetch POST with JSON body\",\"Set Headers: 'Content-type': 'application/json'\",\"Stringify Body: body: JSON.stringify(task)\",\"Update State: Add returned task with _id to state\",\"Phase 4 - Frontend DELETE: Update deleteTask to fetch DELETE\",\"Use _id: Filter by task._id (MongoDB style) not task.id\",\"Update Components: Change all task.id references to task._id in Tasks.js and Task.js\",\"Test Complete: Add task in React, check Atlas, refresh page, delete task\"],\"keyConceptsUsed\":[\"CORS: Allowing cross-origin requests between ports\",\"useEffect: Standard React hook for side effects (data fetching)\",\"Dependency Array []: Tell useEffect to run once on mount\",\"Async/Await in React: Handling Promises in functional components\",\"REST API Integration: Complete CRUD from client to server\"]},\"microProject\":{\"title\":\"The Loading Spinner\",\"goal\":\"Improve UX during Async calls\",\"durationMin\":30,\"steps\":[\"In App.js, create state: const [isLoading, setIsLoading] = useState(true)\",\"In useEffect, after setTasks(data), call setIsLoading(false)\",\"In JSX return, use ternary: {isLoading ? <h3>Loading Tasks...</h3> : tasks.length > 0 ? <Tasks /> : 'No Tasks'}\",\"Test: Refresh page, should briefly see Loading Tasks... before data appears\",\"Bonus: Add CSS spinner animation for visual feedback\"]},\"testingChecklist\":[{\"description\":\"Opening React loads current tasks from Database\",\"checked\":false},{\"description\":\"Adding task updates UI and saves to Database\",\"checked\":false},{\"description\":\"Reloading page does not lose new task\",\"checked\":false},{\"description\":\"Deleting task removes from UI and Database\",\"checked\":false},{\"description\":\"No CORS errors in browser console\",\"checked\":false},{\"description\":\"Loading Spinner: Brief Loading... text appears on refresh\",\"checked\":false}],\"debuggingGuide\":[{\"symptom\":\"Cross-Origin Request Blocked\",\"fix\":\"You forgot app.use(cors()) in Node backend. Restart backend after adding it\"},{\"symptom\":\"Keys in React failing (Warning: Each child...)\",\"fix\":\"MongoDB generates _id (underscore). Change map keys to key={task._id}\"},{\"symptom\":\"NetworkError when fetching\",\"fix\":\"Is backend running? Need TWO terminals open. One for React (npm start), one for Node (npm run dev)\"},{\"symptom\":\"Add task appears but delete doesn't work\",\"fix\":\"Check deleteTask function. Are you passing _id? Check network tab for /tasks/undefined vs /tasks/64f...\"},{\"symptom\":\"Infinite Loop! Browser crashes with thousands of fetches\",\"fix\":\"You forgot Dependency Array in useEffect. Change useEffect(() => {}) to useEffect(() => {}, [])\"}],\"selfTestQuestions\":[{\"question\":\"What hook is used to perform side effects (like data fetching) in React?\",\"answer\":\"useEffect\"},{\"question\":\"Why do we need JSON.stringify(task) when sending data?\",\"answer\":\"Because APIs expect text (strings), not JavaScript Objects\"},{\"question\":\"What happens if you don't use cors on the backend?\",\"answer\":\"The browser blocks the request (CORS Policy)\"},{\"question\":\"Does fetch return the data immediately?\",\"answer\":\"No, it returns a Promise. You must await the response\"}],\"javascriptConcept\":{\"name\":\"Client-Side Rendering (CSR) vs. API\",\"explanation\":\"Old Way (Day 8): Server sends HTML. New Way (Today): Server sends JSON (Data). React (Client) builds HTML using that data. Benefit: Page feels like an app (no refreshes). We only download the data we need.\"},\"revisionDrill\":{\"tasks\":[\"Look at App.js. Identify 3 distinct parts: State (Data storage), Effects (Data fetching), JSX (Visuals)\",\"Write useEffect skeleton from memory\",\"Write command to install cors\",\"Explain data flow: React Input -> Function -> API -> DB -> Screen\"]},\"documentationStudy\":{\"resources\":[\"https://react.dev/learn/synchronizing-with-effects\",\"https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS\"],\"focusPoints\":[\"Why we cannot make useEffect callback itself async (useEffect(async () => forbidden). Must define function inside\",\"Why browsers care about CORS (preventing malicious sites from reading your bank data)\"]},\"practice\":{\"exercises\":[\"Fetch: Write fetch POST request by hand. Don't forget headers object\",\"React Keys: Why does React need key prop in lists? (Hint: Performance/Re-ordering)\",\"Mongo ID: Log task object to console. Notice _id field. What type is it?\",\"Refactoring: Move fetch URLs (http://localhost:5000) into variable or config file\"],\"debugging\":[]},\"motivation\":\"This is the Holy Grail moment. You have frontend talking to backend. You built a complete system. 99% of web development is exactly what you did today: Fetch data, Show data, Change data.\",\"disciplineRules\":[\"Check Network Tab. When debugging API calls, don't guess. Open Chrome DevTools -> Network. Look at Response tab\",\"I am a Full Stack Developer. I own the pixel, and I own the database\",\"Successfully add and delete 5 tasks without looking at console for errors\"],\"notes\":\"\",\"endOfDaySummaryTemplate\":{\"achievements\":\"COMPLETED FULL STACK INTEGRATION. Connected React to Mongo. Built complete MERN application\",\"struggles\":\"\",\"tomorrowPlan\":\"\",\"completedTasks\":[],\"challengesFaced\":\"\",\"lessonsLearned\":\"\",\"tomorrowGoals\":[\"Refine application: Add Authentication (JWT) basics or Deployment preparation to finalize MERN journey\"],\"todayBuilt\":\"\",\"todayLearned\":\"\",\"syntaxMemorized\":\"\"}},{\"dayNumber\":12,\"title\":\"Authentication & Security - JWT & Bcrypt\",\"completed\":false,\"badge\":\"Security Engineer\",\"video\":{\"youtubeId\":\"ZxKM3DCV2kE\",\"timestamps\":[{\"label\":\"Auth Theory & Security\",\"start\":75600,\"end\":76200,\"description\":\"Authentication vs Authorization. Why never store plain text passwords (Hashing). How JWT works as digital ID cards\"},{\"label\":\"Backend Auth - Setup\",\"start\":76200,\"end\":76800,\"description\":\"Install bcryptjs (hashing) and jsonwebtoken (tokens). Create User Model in MongoDB\"},{\"label\":\"Backend Auth - Routes\",\"start\":76800,\"end\":77400,\"description\":\"Build Register and Login endpoints. Implement password comparison logic\"}]},\"schedule\":[{\"start\":\"09:00\",\"end\":\"10:30\",\"title\":\"Session 1: Auth Theory & Security\",\"description\":\"Watch sections on AuthN vs AuthZ. Learn password hashing and JWT\"},{\"start\":\"10:30\",\"end\":\"10:45\",\"title\":\"Short Break\",\"description\":\"Walk and hydrate\"},{\"start\":\"10:45\",\"end\":\"12:15\",\"title\":\"Session 2: Backend Auth - Setup\",\"description\":\"Install bcryptjs and jsonwebtoken. Create User Model\"},{\"start\":\"12:15\",\"end\":\"13:00\",\"title\":\"Long Break\",\"description\":\"Lunch\"},{\"start\":\"13:00\",\"end\":\"14:00\",\"title\":\"Session 3: Backend Auth - Routes\",\"description\":\"Build Register and Login endpoints with password logic\"},{\"start\":\"14:00\",\"end\":\"15:30\",\"title\":\"Main Project Build\",\"description\":\"Task Tracker API (Adding User Accounts)\"},{\"start\":\"15:30\",\"end\":\"16:30\",\"title\":\"Micro-Project\",\"description\":\"Token Generator (Manual JWT signing script)\"}],\"topics\":[\"Authentication (AuthN) - Verifying identity\",\"Authorization (AuthZ) - Verifying access rights\",\"Bcrypt (Password hashing)\",\"JWT (JSON Web Token - Stateless auth)\",\"Middleware Protection (Route guards)\"],\"milestones\":[\"Register new user via Postman and see hashed password in MongoDB Atlas\",\"Login with user and receive valid JWT token string in response\",\"Create protected route that fails without token and succeeds with one\"],\"mainProject\":{\"title\":\"Task Tracker API - User Authentication System\",\"description\":\"Secure the Task Tracker API by adding User System. Users must register and login. Implement backend logic (Models, Controllers, Routes) for secure registration and login with JWT tokens.\",\"folderStructure\":\"/task-tracker-backend\\n  ├── config/db.js\\n  ├── controllers/\\n  │    ├── taskController.js\\n  │    └── userController.js  <-- NEW\\n  ├── middleware/\\n  │    └── authMiddleware.js  <-- NEW\\n  ├── models/\\n  │    ├── Task.js\\n  │    └── User.js            <-- NEW\\n  ├── routes/\\n  │    ├── taskRoutes.js\\n  │    └── userRoutes.js      <-- NEW\\n  ├── server.js\\n  └── package.json\",\"steps\":[\"Install: npm install bcryptjs jsonwebtoken\",\"User Model: Create models/User.js with name, email (unique), password fields\",\"Add timestamps: { timestamps: true } in schema\",\"Controller Setup: Create controllers/userController.js\",\"Import: jwt, bcrypt, User model\",\"Register Logic: Check if fields exist, check if user exists\",\"Hash Password: const salt = await bcrypt.genSalt(10); const hashedPassword = await bcrypt.hash(password, salt)\",\"Create User: await User.create({ name, email, password: hashedPassword })\",\"Generate Token: Create generateToken helper using jwt.sign({ id }, JWT_SECRET, { expiresIn: '30d' })\",\"Response: Return JSON with _id, name, email, token\",\"Login Logic: Find user by email, compare password with bcrypt.compare()\",\"If match: Return JSON with token. If not: 400 Invalid credentials\",\"Get Me Logic: Create getMe endpoint that returns req.user\",\"Routes: Create routes/userRoutes.js with POST /, POST /login, GET /me\",\"Auth Middleware: Create middleware/authMiddleware.js with protect function\",\"Extract Token: From Authorization: Bearer <token> header\",\"Verify Token: jwt.verify(token, JWT_SECRET)\",\"Attach User: req.user = await User.findById(decoded.id).select('-password')\",\"Server Config: app.use('/api/users', userRoutes)\",\"Add JWT_SECRET to .env file\",\"Test: Register user, Login, Access /me with Bearer token\"],\"keyConceptsUsed\":[\"Salting & Hashing: Modifying password to random characters in database\",\"Bearer Token: Standard way to send tokens in HTTP headers\",\"Middleware Protection: Intercepting request to check valid token\",\"JWT Signature: Cryptographic verification of token authenticity\",\"Password Security: One-way encryption prevents reverse engineering\"]},\"microProject\":{\"title\":\"Token Generator Script\",\"goal\":\"Understand JWT structure\",\"durationMin\":30,\"steps\":[\"Create token-test.js\",\"const jwt = require('jsonwebtoken')\",\"Create payload: const user = { id: 123, name: 'Alice' }\",\"Sign token: const token = jwt.sign(user, 'secretKey')\",\"Log the token to see encoded string\",\"Decode: const decoded = jwt.verify(token, 'secretKey')\",\"Log decoded object to see original data\",\"Experiment: Try changing secretKey in verify to 'wrongKey' and observe error\"]},\"testingChecklist\":[{\"description\":\"Registering user creates document in Mongo with hashed password (not plain text)\",\"checked\":false},{\"description\":\"Registering with existing email fails (Unique check)\",\"checked\":false},{\"description\":\"Logging in returns long JWT string\",\"checked\":false},{\"description\":\"Accessing /api/users/me without token returns 401 Not Authorized\",\"checked\":false},{\"description\":\"Accessing /api/users/me with token returns user data\",\"checked\":false},{\"description\":\"Token Generator: Can see encoded string and decoded data\",\"checked\":false}],\"debuggingGuide\":[{\"symptom\":\"jwt malformed or invalid signature\",\"fix\":\"Ensure JWT_SECRET in .env matches what you use in jwt.verify. Ensure sending token as Bearer <token> (with space)\"},{\"symptom\":\"Password not hashing\",\"fix\":\"Ensure you used await on bcrypt.hash. It is async operation\"},{\"symptom\":\"req.user is undefined in controller\",\"fix\":\"protect middleware failed to assign it, or you forgot to add protect middleware to route line in userRoutes.js\"},{\"symptom\":\"Illegal arguments: undefined, string\",\"fix\":\"Happens in bcrypt.hash/compare if password is undefined. Check req.body.password. Did you use app.use(express.json())?\"},{\"symptom\":\"Postman hangs forever\",\"fix\":\"Likely have if statement in middleware that didn't call next() or res.send(). Every path must end response or move next\"}],\"selfTestQuestions\":[{\"question\":\"Why is bcrypt safer than saving plain text?\",\"answer\":\"It hashes passwords (one-way encryption) making them unreadable even to admins\"},{\"question\":\"What does the next() function do in middleware?\",\"answer\":\"It passes control to the next middleware or route handler function\"},{\"question\":\"Where do we typically store the JWT on the client side?\",\"answer\":\"LocalStorage (easiest) or HTTP-Only Cookie (more secure)\"},{\"question\":\"What happens if you lose your JWT_SECRET?\",\"answer\":\"You cannot verify any existing tokens issued to users (everyone gets logged out)\"}],\"javascriptConcept\":{\"name\":\"Authentication vs. Authorization\",\"explanation\":\"Authentication (Who are you?): Taking email/password, checking DB, issuing Token (ID Card). Authorization (What can you do?): Checking Token on every request, allowing access to specific routes. Example: Everyone can enter building lobby (Public Route), but only employees with badges can enter elevator (Protected Route).\"},\"revisionDrill\":{\"tasks\":[\"Open MongoDB Atlas. Look at users collection. Notice password field is long string of garbage characters. That is security\",\"Write bcrypt.hash syntax from memory\",\"Write jwt.sign syntax from memory\",\"Explain what a Bearer Token is\"]},\"documentationStudy\":{\"resources\":[\"https://jwt.io/introduction\",\"https://www.npmjs.com/package/bcryptjs\"],\"focusPoints\":[\"Structure of JWT (Header.Payload.Signature)\",\"Why we hash passwords (if DB is hacked, hackers still don't know real passwords)\"]},\"practice\":{\"exercises\":[\"Destructuring: In login controller, swap const email = req.body.email with const { email, password } = req.body\",\"Middleware: Write middleware function logger that logs URL of every request, then passes control with next()\",\"Mongoose: Write query to find user by ID excluding password field (.select('-password'))\",\"Refactoring: Wrap controller functions in try...catch blocks to prevent server crashes\"],\"debugging\":[]},\"motivation\":\"Security is the most serious part of web development. Today you learned how to protect users. You are no longer building toys; you are building systems that can handle real-world user data responsibly.\",\"disciplineRules\":[\"Never commit .env file. Check .gitignore right now. Ensure .env listed. If you push secrets to GitHub, consider them compromised\",\"I am the bouncer. My middleware stands at door and checks every ID card (Token). No ID, no entry\",\"Successfully create user, log them in, and access protected route using Postman without tutorial\"],\"notes\":\"\",\"endOfDaySummaryTemplate\":{\"achievements\":\"Implemented full Backend Authentication (Register/Login); Secured API Routes with JWT\",\"struggles\":\"\",\"tomorrowPlan\":\"\",\"completedTasks\":[],\"challengesFaced\":\"\",\"lessonsLearned\":\"\",\"tomorrowGoals\":[\"Final Integration: Connect React Frontend to Auth system. Users log in from browser and see their specific tasks\"],\"todayBuilt\":\"\",\"todayLearned\":\"\",\"syntaxMemorized\":\"\"}},{\"dayNumber\":13,\"title\":\"Frontend Auth Integration - Redux Toolkit\",\"completed\":false,\"badge\":\"State Manager\",\"video\":{\"youtubeId\":\"ZxKM3DCV2kE\",\"timestamps\":[{\"label\":\"State Management & Redux\",\"start\":77400,\"end\":77700,\"description\":\"Frontend State Management. Why we need global store (Redux Toolkit) to hold User object. Avoid prop drilling\"},{\"label\":\"The Auth Service\",\"start\":77700,\"end\":78000,\"description\":\"Create service file in React to handle HTTP POST to backend (Register/Login). Save Token to localStorage\"},{\"label\":\"Login & Register UI\",\"start\":78000,\"end\":78300,\"description\":\"Build actual Forms in React. Use useState for inputs and useDispatch to send data to Redux\"}]},\"schedule\":[{\"start\":\"09:00\",\"end\":\"10:30\",\"title\":\"Session 1: State Management & Redux\",\"description\":\"Watch section on Frontend State Management and Redux Toolkit\"},{\"start\":\"10:30\",\"end\":\"10:45\",\"title\":\"Short Break\",\"description\":\"Stretch\"},{\"start\":\"10:45\",\"end\":\"12:15\",\"title\":\"Session 2: The Auth Service\",\"description\":\"Create service file to handle HTTP requests and localStorage\"},{\"start\":\"12:15\",\"end\":\"13:00\",\"title\":\"Long Break\",\"description\":\"Lunch\"},{\"start\":\"13:00\",\"end\":\"14:00\",\"title\":\"Session 3: Login & Register UI\",\"description\":\"Build Forms in React with useState and useDispatch\"},{\"start\":\"14:00\",\"end\":\"15:30\",\"title\":\"Main Project Build\",\"description\":\"Task Tracker (Auth Integration - Part 1)\"},{\"start\":\"15:30\",\"end\":\"16:30\",\"title\":\"Micro-Project\",\"description\":\"The Logout Button (Clearing State)\"}],\"topics\":[\"Redux Toolkit (RTK) - Modern React State\",\"Slices - Collections of logic per feature\",\"AsyncThunk - Async API calls in Redux\",\"LocalStorage (Client) - Storing JWT\",\"React Router Dom - Navigation after login\"],\"milestones\":[\"Install Redux Toolkit and set up global store\",\"Build Register page that creates user in MongoDB\",\"Store returned JWT in browser's LocalStorage\"],\"mainProject\":{\"title\":\"Task Tracker - Frontend Auth Integration\",\"description\":\"Connect Frontend to Backend Auth. Install Redux Toolkit to manage user state (isLoading, isSuccess, user object). Build Register/Login pages. By end of day, sign up new user from React App.\",\"folderStructure\":\"/frontend/src\\n  ├── app/\\n  │    └── store.js        <-- NEW (Global State Store)\\n  ├── features/\\n  │    └── auth/\\n  │         ├── authSlice.js    <-- NEW (State Logic)\\n  │         └── authService.js  <-- NEW (HTTP Calls)\\n  ├── pages/\\n  │    ├── Login.jsx\\n  │    ├── Register.jsx\\n  │    └── Dashboard.jsx\\n  └── App.js\",\"steps\":[\"Phase 1 - Setup: npm install @reduxjs/toolkit react-redux axios react-router-dom react-toastify\",\"Auth Service: Create features/auth/authService.js\",\"Define API_URL: '/api/users/' (Setup proxy or use full URL)\",\"Register Function: axios.post(API_URL, userData) and save to localStorage\",\"Export authService with register function\",\"Phase 2 - Redux Slice: Create features/auth/authSlice.js\",\"Initial State: user from localStorage, isError, isSuccess, isLoading, message\",\"AsyncThunk: export const register = createAsyncThunk('auth/register', async (user, thunkAPI))\",\"Try/Catch: Call authService.register, handle errors with thunkAPI.rejectWithValue\",\"Create Slice: Use createSlice with extraReducers for pending/fulfilled/rejected\",\"Phase 3 - Store: Create app/store.js with configureStore\",\"Add authReducer to store: { auth: authReducer }\",\"Provider: Wrap App.js in <Provider store={store}>\",\"Phase 4 - Register UI: Create pages/Register.jsx\",\"Form: Name, Email, Password, Confirm Password inputs\",\"Dispatch: Import useDispatch and dispatch(register({ name, email, password }))\",\"Redirect: useNavigate and useEffect to redirect on success\",\"Phase 5 - Proxy: Add proxy: http://localhost:5000 to package.json\",\"Test: Register user, check localStorage, check Redux DevTools\"],\"keyConceptsUsed\":[\"Redux Store: One big object holding app state\",\"Dispatch: Sending signals to the store\",\"Reducer: Function that changes state based on signals\",\"Proxy: Frontend talks to backend on same domain during dev\",\"AsyncThunk: Handling async API calls in Redux\"]},\"microProject\":{\"title\":\"The Logout Button\",\"goal\":\"Clearing State & Storage\",\"durationMin\":30,\"steps\":[\"In authService.js, add logout function: localStorage.removeItem('user')\",\"In authSlice.js, add logout AsyncThunk that calls service\",\"Add logout case in extraReducers to set user = null\",\"In Header.js (or Navbar): Import useDispatch and logout\",\"Add button: <button onClick={() => dispatch(logout())}>Logout</button>\",\"Import useSelector to check if user exists\",\"Only show Logout button if logged in\",\"Test: Clicking Logout removes from LocalStorage and updates UI\"]},\"testingChecklist\":[{\"description\":\"Redux DevTools shows auth state\",\"checked\":false},{\"description\":\"Register form submit sends POST request (Check Network Tab)\",\"checked\":false},{\"description\":\"User object appears in Chrome Application Tab -> Local Storage\",\"checked\":false},{\"description\":\"User redirected to Dashboard after success\",\"checked\":false},{\"description\":\"Redux state changes from isLoading: true -> isSuccess: true\",\"checked\":false},{\"description\":\"Logout: Clicking button removes from LocalStorage\",\"checked\":false}],\"debuggingGuide\":[{\"symptom\":\"404 Not Found on API call\",\"fix\":\"Proxy isn't working or wrong URL. Try full URL http://localhost:5000/api/users temporarily\"},{\"symptom\":\"Actions must be plain objects\",\"fix\":\"Tried to dispatch async function without createAsyncThunk or forgot to call function: dispatch(register()) vs dispatch(register)\"},{\"symptom\":\"Redux state isn't updating\",\"fix\":\"Did you wrap App in <Provider> in index.js?\"},{\"symptom\":\"You register, page refreshes, but logged out again\",\"fix\":\"Forgot to initialize Redux state from LocalStorage. Check initialState in authSlice reads localStorage.getItem('user')\"},{\"symptom\":\"Network Error (CORS) even with Proxy\",\"fix\":\"Restart React server (npm start) after changing package.json. Proxy needs restart to load\"}],\"selfTestQuestions\":[{\"question\":\"What is the purpose of createAsyncThunk?\",\"answer\":\"To handle asynchronous logic (like API calls) inside Redux\"},{\"question\":\"Why do we need to JSON.stringify data before putting it in LocalStorage?\",\"answer\":\"LocalStorage only stores Strings\"},{\"question\":\"What hook allows us to select data from the Redux store?\",\"answer\":\"useSelector\"},{\"question\":\"What hook allows us to send actions to the Redux store?\",\"answer\":\"useDispatch\"}],\"javascriptConcept\":{\"name\":\"Global State vs. Local State\",\"explanation\":\"Local State (useState): Things only this component cares about (e.g., text inside form input). Global State (Redux/Context): Things whole app cares about (e.g., Is user logged in? Theme preference?). Rule of Thumb: Keep state as local as possible. Only elevate to Redux if multiple distant components need it.\"},\"revisionDrill\":{\"tasks\":[\"Open Redux DevTools extension. Watch actions fire as you Register. auth/register/pending -> auth/register/fulfilled\",\"Draw Redux flow on paper (Action -> Dispatch -> Reducer -> Store)\",\"Write command to install Redux Toolkit\",\"Explain what a Slice is in Redux\"]},\"documentationStudy\":{\"resources\":[\"https://redux-toolkit.js.org/tutorials/quick-start\",\"https://redux-toolkit.js.org/api/createAsyncThunk\"],\"focusPoints\":[\"Circle of Life in Redux: View -> Action -> Dispatch -> Store -> View\",\"Why we don't modify state directly (Toolkit uses Immer library for apparent mutations)\"]},\"practice\":{\"exercises\":[\"JS Storage: Write line of code to save object {id: 1} to LocalStorage (Hint: JSON.stringify)\",\"Ternary UI: Write JSX that says Welcome User if user is true, and Please Login if false\",\"Axios: Write catch block that logs error.response.data.message\",\"Refactoring: Move Header logic to use useSelector((state) => state.auth) instead of checking localStorage directly\"],\"debugging\":[]},\"motivation\":\"Redux is famous for being hard or boilerplate-heavy. Do not get discouraged by file count. You are setting up professional architecture. Once setup, adding new features is incredibly organized and scalable.\",\"disciplineRules\":[\"Do not mix logic. Keep API calls in authService. Keep State logic in authSlice. Keep UI in Register.jsx. Separation of Concerns\",\"I am not just hacking a script; I am Architecting a Solution\",\"Successfully register user and see their name persist on screen even after closing and reopening browser\"],\"notes\":\"\",\"endOfDaySummaryTemplate\":{\"achievements\":\"Integrated Redux Toolkit; Connected Frontend Auth to Backend with localStorage persistence\",\"struggles\":\"\",\"tomorrowPlan\":\"\",\"completedTasks\":[],\"challengesFaced\":\"\",\"lessonsLearned\":\"\",\"tomorrowGoals\":[\"Grand Finale: Let users create their own tasks, secure task routes on frontend, deploy full stack masterpiece\"],\"todayBuilt\":\"\",\"todayLearned\":\"\",\"syntaxMemorized\":\"\"}},{\"dayNumber\":14,\"title\":\"MERN Complete - Deployment & Graduation\",\"completed\":false,\"badge\":\"MERN Stack Developer\",\"video\":{\"youtubeId\":\"ZxKM3DCV2kE\",\"timestamps\":[{\"label\":\"Task Redux Cycle\",\"start\":78300,\"end\":78600,\"description\":\"Connect specific data (Tasks) to Redux. Pass token from Auth state to Task service for authorized API calls\"},{\"label\":\"The Dashboard & Protection\",\"start\":78600,\"end\":78900,\"description\":\"Build Dashboard. Use useEffect to check login status. Fetch and display user-specific tasks\"},{\"label\":\"Deployment\",\"start\":78900,\"end\":79200,\"description\":\"Prepare MERN app for production. Build scripts, environment variables, deploy to Render/Vercel\"}]},\"schedule\":[{\"start\":\"09:00\",\"end\":\"10:30\",\"title\":\"Session 1: Task Redux Cycle\",\"description\":\"Watch final section on connecting Tasks to Redux with auth tokens\"},{\"start\":\"10:30\",\"end\":\"10:45\",\"title\":\"Short Break\",\"description\":\"Celebrate the final day!\"},{\"start\":\"10:45\",\"end\":\"12:15\",\"title\":\"Session 2: Dashboard & Protection\",\"description\":\"Build Dashboard with auth checks and task fetching\"},{\"start\":\"12:15\",\"end\":\"13:00\",\"title\":\"Long Break\",\"description\":\"Lunch\"},{\"start\":\"13:00\",\"end\":\"14:00\",\"title\":\"Session 3: Deployment\",\"description\":\"Learn production deployment to Render/Vercel\"},{\"start\":\"14:00\",\"end\":\"15:30\",\"title\":\"Main Project Build\",\"description\":\"The MERN Task Tracker (Final Polish & Launch)\"},{\"start\":\"15:30\",\"end\":\"16:30\",\"title\":\"Graduation Review\",\"description\":\"Review 14-day journey and plan your portfolio\"}],\"topics\":[\"Protected API Calls (Authorization: Bearer <token>)\",\"Redux Selectors (Accessing state across slices)\",\"Redirect Logic (Client-side route protection)\",\"Deployment (Moving from localhost to live URL)\",\"Professional Polish (Cleanup, Readme, Screenshots)\"],\"milestones\":[\"Successfully add task saved to MongoDB under your specific user ID\",\"Refresh page and see only your tasks (not other users')\",\"Have app running on live URL (optional but recommended)\"],\"mainProject\":{\"title\":\"The MERN Task Tracker - Complete Full Stack Application\",\"description\":\"Grand Finale. Connect Task functionality to Auth. Dashboard loads with token to fetch user-specific tasks. Add and delete tasks privately. Deploy to production.\",\"folderStructure\":\"/frontend/src/features/tasks\\n  ├── taskService.js  <-- NEW\\n  └── taskSlice.js    <-- NEW\\n/frontend/src/components\\n  ├── TaskForm.jsx    <-- NEW\\n  └── TaskItem.jsx    <-- NEW\",\"steps\":[\"Phase 1 - Task Service: Create features/tasks/taskService.js\",\"Helper Function: Accept token parameter for auth\",\"getTasks: axios.get(API_URL, { headers: { Authorization: Bearer ${token} } })\",\"createTask: POST with same auth headers config\",\"deleteTask: DELETE with same auth headers config\",\"Phase 2 - Task Slice: Create features/tasks/taskSlice.js\",\"Initial State: tasks: [], isError, isSuccess, isLoading, message\",\"Create Thunks: createTask, getTasks, deleteTask\",\"Get Token: const token = thunkAPI.getState().auth.user.token\",\"Call Service: Pass token to service functions\",\"Extra Reducers: Handle pending/fulfilled/rejected for all thunks\",\"On getTasks.fulfilled: state.tasks = action.payload\",\"On createTask.fulfilled: state.tasks.push(action.payload)\",\"On deleteTask.fulfilled: Filter out deleted task\",\"Add to Store: Import taskReducer in app/store.js\",\"Phase 3 - Dashboard: Open pages/Dashboard.jsx\",\"Auth Check: useEffect to redirect if no user\",\"Dispatch getTasks: On component mount\",\"Cleanup: Return dispatch(reset()) on unmount\",\"Render: Welcome message, TaskForm, TaskItem list\",\"Phase 4 - Deployment: Backend to Render, Frontend to Vercel\",\"Set Environment Variables in cloud dashboard\",\"Update service URLs from localhost to production URLs\",\"Test: Live app with real users and data\"],\"keyConceptsUsed\":[\"Bearer Authentication: Passing JWT in headers for backend verification\",\"ThunkAPI: Accessing entire state tree from different slice\",\"Cleanup Function: Reset state when leaving page\",\"Production Build: Optimized static files for deployment\",\"Environment Variables: Different configs for dev vs production\"]},\"microProject\":{\"title\":\"The Cleanup & Readme\",\"goal\":\"Professional Polish\",\"durationMin\":45,\"steps\":[\"Console Logs: Search entire project for console.log and delete/comment them\",\"Readme.md: Create README.md in root\",\"Title: MERN Task Tracker\",\"Description: Full-stack task management app\",\"Tech Stack: MongoDB, Express, React, Node, Redux Toolkit\",\"Usage: Register a user to start tracking tasks\",\"Git: Ensure everything committed (git add ., git commit)\",\"Screenshot: Take screenshot of Dashboard and add to Readme\"]},\"testingChecklist\":[{\"description\":\"Login redirects successfully to Dashboard\",\"checked\":false},{\"description\":\"Dashboard shows Welcome [Name]\",\"checked\":false},{\"description\":\"Creating task adds it to list\",\"checked\":false},{\"description\":\"Refreshing page keeps tasks visible\",\"checked\":false},{\"description\":\"Logging out and in as different user shows empty list (Privacy Check)\",\"checked\":false},{\"description\":\"If deployed: Live URL works on your phone\",\"checked\":false}],\"debuggingGuide\":[{\"symptom\":\"Not Authorized when fetching tasks\",\"fix\":\"Check taskService.js. Are you passing config object { headers: ... } as second argument to axios.get? (For POST, it's third argument)\"},{\"symptom\":\"Dashboard loops infinitely\",\"fix\":\"Check useEffect dependency array. If you include tasks and fetching updates tasks, creates loop. Only include dispatch, navigate, user\"},{\"symptom\":\"Deploy fails\",\"fix\":\"Ensure you did not upload node_modules. Check .gitignore\"},{\"symptom\":\"Login works but Dashboard says No Tasks even though you have them in DB\",\"fix\":\"Check Redux DevTools. Is tasks state populated? If yes, check .map() logic. If no, check getTasks response in Network tab\"},{\"symptom\":\"Proxy error: Could not proxy request\",\"fix\":\"Only works in development. If deployed, remove proxy from package.json and use full backend URL in services\"}],\"selfTestQuestions\":[{\"question\":\"What is the purpose of the Authorization header?\",\"answer\":\"To send credentials (Token) to the server\"},{\"question\":\"How do you redirect a user in React Router v6?\",\"answer\":\"const navigate = useNavigate(); navigate('/path');\"},{\"question\":\"Where does the Build folder come from?\",\"answer\":\"Running npm run build generates it (static files)\"},{\"question\":\"Describe the flow when user clicks Add Task\",\"answer\":\"View -> Dispatch -> Thunk -> Service -> API -> DB -> Response -> Reducer -> Store -> View\"}],\"javascriptConcept\":{\"name\":\"The Full Stack Cycle (MERN)\",\"explanation\":\"MongoDB: Stores the data. Express: Listens for requests. React: Displays the UI. Node: Runs the server. Redux: Manages the state between them. You have now touched every part of this cycle.\"},\"revisionDrill\":{\"tasks\":[\"Look at Project folder. You have frontend and backend. Controllers, Models, Routes, Components, Slices, Services. Professional architecture\",\"List 4 CRUD operations and HTTP methods (Create-POST, Read-GET, Update-PUT, Delete-DELETE)\",\"Explain what thunkAPI is used for\"]},\"documentationStudy\":{\"resources\":[\"https://render.com/docs/deploy-node-express-app\",\"https://vercel.com/docs/frameworks/react\"],\"focusPoints\":[\"Environment Variables: Why set in Dashboard (Production) vs .env (Development)\",\"Build Commands: What happens when cloud builds app (installing dependencies, compacting JS)\"]},\"practice\":{\"exercises\":[\"Axios: Write code to send DELETE request with Bearer Token header\",\"Redux: How to access auth state inside taskSlice? (Hint: thunkAPI.getState())\",\"Security: Why shouldn't we store JWT in standard Cookie without HttpOnly? (XSS Attacks)\",\"Refactoring: Understand why components render twice in logs (React.StrictMode in index.js - intentional in Dev)\"],\"debugging\":[]},\"motivation\":\"You made it. 14 Days. You started with HTML tags and ended with deployed, secured, database-backed application. You have done what 90% of tutorial-watchers never do: You Finished.\",\"disciplineRules\":[\"Do not stop coding. Forgetting Curve is steep. Tomorrow, build something small. Just keep hands moving\",\"I am no longer a student following instructions. I am a builder capable of solving problems\",\"Post project on GitHub. Pin to profile. Share on LinkedIn/Twitter. Be proud of your work\"],\"notes\":\"\",\"endOfDaySummaryTemplate\":{\"achievements\":\"COMPLETED THE 14-DAY FULL STACK BOOTCAMP. Status: Junior Full Stack Developer\",\"struggles\":\"\",\"tomorrowPlan\":\"\",\"completedTasks\":[],\"challengesFaced\":\"\",\"lessonsLearned\":\"\",\"tomorrowGoals\":[\"Build 2-3 more apps (e-Commerce, Blog, Social Media) to solidify knowledge\",\"Learn TypeScript: React + Types (Very popular)\",\"Apply for Jobs: You have skills for Junior/Intern roles\"],\"todayBuilt\":\"\",\"todayLearned\":\"\",\"syntaxMemorized\":\"\"}}]}"));}),
"[project]/lib/storage.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getDaysData",
    ()=>getDaysData,
    "saveDayData",
    ()=>saveDayData
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$curriculum$2e$json__$28$json$29$__ = __turbopack_context__.i("[project]/data/curriculum.json (json)");
;
function getDaysData() {
    if ("TURBOPACK compile-time truthy", 1) return [];
    //TURBOPACK unreachable
    ;
    const stored = undefined;
}
function saveDayData(day) {
    const days = getDaysData();
    const updatedDays = days.map((d)=>d.dayNumber === day.dayNumber ? day : d);
    localStorage.setItem("aura-days", JSON.stringify(updatedDays));
}
}),
"[project]/components/days-list.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DaysList",
    ()=>DaysList
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_react-dom@19.2.0_react@19.2.0__react@19.2.0/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_react-dom@19.2.0_react@19.2.0__react@19.2.0/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$day$2d$accordion$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/day-accordion.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$day$2d$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/day-card.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$day$2d$modal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/day-modal.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$view$2d$toggle$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/view-toggle.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$storage$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/storage.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
function DaysList() {
    const [days, setDays] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [view, setView] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("card");
    const [selectedDay, setSelectedDay] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        setDays((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$storage$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getDaysData"])());
        // Load view preference from localStorage
        const savedView = localStorage.getItem("curriculum-view");
        if (savedView) {
            setView(savedView);
        }
    }, []);
    const handleDayUpdate = (updatedDay)=>{
        console.log('handleDayUpdate called for Day', updatedDay.dayNumber, 'completed:', updatedDay.completed);
        const updatedDays = days.map((d)=>d.dayNumber === updatedDay.dayNumber ? updatedDay : d);
        setDays(updatedDays);
        localStorage.setItem("aura-days", JSON.stringify(updatedDays));
        console.log('Updated days array and localStorage');
        // Update selected day if it's currently open in modal
        if (selectedDay && selectedDay.dayNumber === updatedDay.dayNumber) {
            setSelectedDay(updatedDay);
            console.log('Updated selectedDay in modal');
        }
    };
    const handleViewChange = (newView)=>{
        setView(newView);
        localStorage.setItem("curriculum-view", newView);
    };
    const handleToggleComplete = (day)=>{
        const updatedDay = {
            ...day,
            completed: !day.completed
        };
        console.log('Toggling completion for Day', day.dayNumber, 'from', day.completed, 'to', updatedDay.completed);
        handleDayUpdate(updatedDay);
    };
    const handleOpenDay = (day)=>{
        // Always get the latest version from state
        const latestDay = days.find((d)=>d.dayNumber === day.dayNumber) || day;
        setSelectedDay(latestDay);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-6",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-between gap-4 flex-wrap",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "text-2xl font-bold text-foreground",
                        children: "Your Curriculum"
                    }, void 0, false, {
                        fileName: "[project]/components/days-list.tsx",
                        lineNumber: 60,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$view$2d$toggle$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ViewToggle"], {
                        view: view,
                        onViewChange: handleViewChange
                    }, void 0, false, {
                        fileName: "[project]/components/days-list.tsx",
                        lineNumber: 61,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/days-list.tsx",
                lineNumber: 59,
                columnNumber: 7
            }, this),
            view === "list" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-4",
                children: days.map((day)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$day$2d$accordion$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DayAccordion"], {
                        day: day,
                        onUpdate: handleDayUpdate
                    }, day.dayNumber, false, {
                        fileName: "[project]/components/days-list.tsx",
                        lineNumber: 68,
                        columnNumber: 13
                    }, this))
            }, void 0, false, {
                fileName: "[project]/components/days-list.tsx",
                lineNumber: 66,
                columnNumber: 9
            }, this),
            view === "card" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",
                children: days.map((day)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$day$2d$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DayCard"], {
                        day: day,
                        onToggleComplete: handleToggleComplete,
                        onOpenDay: handleOpenDay
                    }, day.dayNumber, false, {
                        fileName: "[project]/components/days-list.tsx",
                        lineNumber: 77,
                        columnNumber: 13
                    }, this))
            }, void 0, false, {
                fileName: "[project]/components/days-list.tsx",
                lineNumber: 75,
                columnNumber: 9
            }, this),
            selectedDay && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$day$2d$modal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DayModal"], {
                day: days.find((d)=>d.dayNumber === selectedDay.dayNumber) || selectedDay,
                isOpen: true,
                onClose: ()=>setSelectedDay(null),
                onUpdate: handleDayUpdate
            }, void 0, false, {
                fileName: "[project]/components/days-list.tsx",
                lineNumber: 89,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/days-list.tsx",
        lineNumber: 57,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/progress-overview.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ProgressOverview",
    ()=>ProgressOverview
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_react-dom@19.2.0_react@19.2.0__react@19.2.0/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_react-dom@19.2.0_react@19.2.0__react@19.2.0/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trophy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Trophy$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.454.0_react@19.2.0/node_modules/lucide-react/dist/esm/icons/trophy.js [app-ssr] (ecmascript) <export default as Trophy>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$target$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Target$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.454.0_react@19.2.0/node_modules/lucide-react/dist/esm/icons/target.js [app-ssr] (ecmascript) <export default as Target>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flame$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Flame$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.454.0_react@19.2.0/node_modules/lucide-react/dist/esm/icons/flame.js [app-ssr] (ecmascript) <export default as Flame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$storage$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/storage.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
function ProgressOverview() {
    const [stats, setStats] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        completed: 0,
        total: 14,
        streak: 0,
        badges: 0
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const days = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$storage$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getDaysData"])();
        const completed = days.filter((d)=>d.completed).length;
        const badges = days.filter((d)=>d.completed && d.badge).length;
        setStats({
            completed,
            total: 14,
            streak: completed,
            badges
        });
    }, []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(StatCard, {
                icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$target$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Target$3e$__["Target"], {
                    className: "w-6 h-6"
                }, void 0, false, {
                    fileName: "[project]/components/progress-overview.tsx",
                    lineNumber: 33,
                    columnNumber: 15
                }, void 0),
                label: "Days Completed",
                value: `${stats.completed}/${stats.total}`,
                color: "primary",
                gradient: "from-primary/10 via-accent-purple/10 to-primary/5",
                glowColor: "primary"
            }, void 0, false, {
                fileName: "[project]/components/progress-overview.tsx",
                lineNumber: 32,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(StatCard, {
                icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flame$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Flame$3e$__["Flame"], {
                    className: "w-6 h-6"
                }, void 0, false, {
                    fileName: "[project]/components/progress-overview.tsx",
                    lineNumber: 41,
                    columnNumber: 15
                }, void 0),
                label: "Current Streak",
                value: `${stats.streak} days`,
                color: "accent",
                gradient: "from-accent/10 via-amber-500/10 to-accent/5",
                glowColor: "accent"
            }, void 0, false, {
                fileName: "[project]/components/progress-overview.tsx",
                lineNumber: 40,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(StatCard, {
                icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trophy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Trophy$3e$__["Trophy"], {
                    className: "w-6 h-6"
                }, void 0, false, {
                    fileName: "[project]/components/progress-overview.tsx",
                    lineNumber: 49,
                    columnNumber: 15
                }, void 0),
                label: "Badges Earned",
                value: stats.badges,
                color: "accent-teal",
                gradient: "from-accent-teal/10 via-accent-emerald/10 to-accent-teal/5",
                glowColor: "teal"
            }, void 0, false, {
                fileName: "[project]/components/progress-overview.tsx",
                lineNumber: 48,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/progress-overview.tsx",
        lineNumber: 31,
        columnNumber: 5
    }, this);
}
function StatCard({ icon, label, value, color, gradient, glowColor }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "group relative overflow-hidden",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `absolute inset-0 bg-gradient-to-br ${gradient} opacity-50 group-hover:opacity-100 transition-all duration-500`
            }, void 0, false, {
                fileName: "[project]/components/progress-overview.tsx",
                lineNumber: 77,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 rounded-2xl bg-gradient-to-br from-transparent via-transparent to-transparent group-hover:from-primary/20 group-hover:via-accent-purple/20 group-hover:to-transparent transition-all duration-500 blur-xl"
            }, void 0, false, {
                fileName: "[project]/components/progress-overview.tsx",
                lineNumber: 80,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative gradient-card rounded-2xl p-8 border border-border/50 group-hover:border-border shadow-premium hover:shadow-premium-hover transition-all duration-300",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-4 mb-5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: `text-${color} p-3.5 rounded-xl bg-gradient-to-br ${gradient} shadow-sm group-hover:scale-110 transition-transform duration-300`,
                                children: icon
                            }, void 0, false, {
                                fileName: "[project]/components/progress-overview.tsx",
                                lineNumber: 83,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-xs font-bold text-muted-foreground uppercase tracking-widest",
                                children: label
                            }, void 0, false, {
                                fileName: "[project]/components/progress-overview.tsx",
                                lineNumber: 88,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/progress-overview.tsx",
                        lineNumber: 82,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-5xl font-bold text-foreground tracking-tight leading-none",
                        children: value
                    }, void 0, false, {
                        fileName: "[project]/components/progress-overview.tsx",
                        lineNumber: 90,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/progress-overview.tsx",
                lineNumber: 81,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/progress-overview.tsx",
        lineNumber: 76,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=_27243428._.js.map
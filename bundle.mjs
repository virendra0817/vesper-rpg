const result=await Bun.build({entrypoints:["game.js"],outdir:"game-build",minify:true})
if(!result.success)throw result.logs
await Bun.write("game.html",await Bun.file("shell.html").text()+"<script>"+await result.outputs[0].text()+"</script>")

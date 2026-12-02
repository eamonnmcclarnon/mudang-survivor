#!/bin/bash
# Rebuild bundle.js from individual modular files in js/
/usr/bin/ruby -e '
files = ["constants.js", "sprites.js", "audio.js", "weapons.js", "enemies.js", "upgrades.js", "engine.js", "main.js"]
combined = "(function() {\n\"use strict\";\n\n"

files.each do |f|
  content = File.read("js/" + f, encoding: "UTF-8")
  content.gsub!(/^\s*import\s+[^;]+;\s*$/m, "")
  content.gsub!(/^\s*export\s+(default\s+)?/, "")
  combined << "// --- " + f + " ---\n" << content << "\n\n"
end

combined << "\n})();\n"
File.write("bundle.js", combined, encoding: "UTF-8")

# Bust browser cache on bundle.js in index.html
if File.exist?("index.html")
  html = File.read("index.html", encoding: "UTF-8")
  html.gsub!(/src="bundle\.js(?:\?v=\d+)?"/, "src=\"bundle.js?v=#{Time.now.to_i}\"")
  File.write("index.html", html, encoding: "UTF-8")
end

puts "bundle.js successfully built! Size: #{File.size("bundle.js")} bytes"
'

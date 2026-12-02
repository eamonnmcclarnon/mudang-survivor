#!/usr/bin/env ruby
# frozen_string_literal: true

require 'webrick'
require 'json'
require 'fileutils'

PORT = 8080
DOC_ROOT = File.expand_path(__dir__)
SAVE_FILE = File.join(DOC_ROOT, 'save.json')

# Create WEBrick server with silent access logs and no-cache headers for development
server = WEBrick::HTTPServer.new(
  Port: PORT,
  DocumentRoot: DOC_ROOT,
  Logger: WEBrick::Log.new($stderr, WEBrick::Log::WARN),
  AccessLog: [],
  RequestCallback: proc { |_req, res|
    res['Cache-Control'] = 'no-store, no-cache, must-revalidate, max-age=0'
  }
)

# API endpoint for persistent disk saving across browsers and sessions
server.mount_proc '/api/save' do |req, res|
  res['Content-Type'] = 'application/json'
  res['Access-Control-Allow-Origin'] = '*'
  res['Access-Control-Allow-Methods'] = 'GET, POST, OPTIONS'
  res['Access-Control-Allow-Headers'] = 'Content-Type'

  if req.request_method == 'OPTIONS'
    res.status = 200
    res.body = ''
  elsif req.request_method == 'GET'
    if File.exist?(SAVE_FILE)
      res.status = 200
      res.body = File.read(SAVE_FILE, encoding: 'UTF-8')
    else
      res.status = 404
      res.body = { error: 'No save file found' }.to_json
    end
  elsif req.request_method == 'POST'
    begin
      body = req.body || ''
      data = JSON.parse(body)
      temp_file = "#{SAVE_FILE}.tmp"
      File.write(temp_file, JSON.pretty_generate(data), encoding: 'UTF-8')
      File.rename(temp_file, SAVE_FILE)
      res.status = 200
      res.body = { success: true, timestamp: Time.now.to_i }.to_json
    rescue => e
      res.status = 500
      res.body = { error: e.message }.to_json
    end
  else
    res.status = 405
    res.body = { error: 'Method not allowed' }.to_json
  end
end

trap('INT')  { server.shutdown }
trap('TERM') { server.shutdown }

puts "=================================================="
puts "  만신: 령 서바이벌 (K-Shaman Survivors) Server"
puts "  URL:       http://localhost:#{PORT}"
puts "  Save File: #{SAVE_FILE}"
puts "=================================================="

server.start

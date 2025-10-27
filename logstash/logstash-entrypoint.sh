#!/bin/bash
# Wait for Elasticsearch to be available
until curl -s http://elasticsearch:9200 >/dev/null; do
  echo "Waiting for Elasticsearch..."
  sleep 5
done



echo "All dependencies are up - starting Logstash"

# Start Logstash
exec /usr/share/logstash/bin/logstash -f /usr/share/logstash/pipeline/logstash.conf
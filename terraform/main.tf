provider "aws" {
  region = "us-east-1"
}

resource "aws_instance" "elk_server" {
  ami           = "ami-0c55b159cbfafe1f0" # Ubuntu AMI
  instance_type = "t3.medium"
  key_name      = "<your_key_pair>"

  tags = {
    Name = "elk-server"
  }
}

output "elk_server_ip" {
  value = aws_instance.elk_server.public_ip
}

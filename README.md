# MongoDB CVE-2025-14847 PoC Setup

This repository sets up a vulnerable instance of MongoDB to demonstrate the exploitation of the CVE-2025-14847 vulnerability. The setup is based on the [MongoBleed](https://github.com/joe-desimone/mongobleed) repository by Joe Desimone, but has been adapted from Python to Rust and includes additional features such as a workload generator.

## Prerequisites

- Docker
- Docker Compose
- Node.js and npm
- Rust (for compiling the exploitation script)

## Setup Instructions

1. **Clone the Repository**:
   ```sh
   git clone https://github.com/kengzzzz/mongobleed-poc.git
   cd mongobleed-poc
   ```

2. **Install Node.js Dependencies**:
   ```sh
   npm install
   ```

3. **Start the MongoDB Container**:
   ```sh
   docker-compose up -d
   ```

4. **Run the Workload Generator**:
   ```sh
   npm run start
   ```

## Components

### `docker-compose.yml`
Configures a single MongoDB container running on port 27017. The container initializes with the script located at `init/init-mongo.js`.

### `init/init-mongo.js`
This script sets up the necessary databases, collections, and user accounts for testing CVE-2025-14847.

### `scripts/workload.js`
A Node.js script that continuously generates random updates to various MongoDB collections to increase memory activity. This helps simulate a more dynamic environment for testing the vulnerability.

## Running the PoC

After setting up the environment, run the exploitation script:

1. **Compile the Exploitation Script**:
   ```sh
   cargo build --release
   ```

2. **Run the Exploitation Script**:
   ```sh
   ./target/release/mongobleed_poc
   ```

3. **Check for Vulnerability**:
   After running the exploitation script, you can check the output to see if the vulnerability has been successfully exploited.

## Important Notes

- This setup is intended for testing purposes only.
- Ensure that you have proper authorization and permissions before using this setup in a production environment.

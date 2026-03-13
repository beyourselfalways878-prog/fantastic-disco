-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. Devices Table (The "Cache")
create table devices (
  id uuid default uuid_generate_v4() primary key,
  tac varchar(8) unique not null,
  brand varchar(100),
  model varchar(200),
  model_name varchar(200),
  release_year integer,
  specs jsonb, -- {ram: '6GB', storage: '128GB', display: '6.1"'}
  compatible_networks text[], -- ['Airtel', 'Jio', 'VI']
  source varchar(50) default 'manual', -- 'gsmarena', 'phonedb', 'manual'
  updated_at timestamp with time zone default now(),
  created_at timestamp with time zone default now()
);

-- 2. IMEI Checks Table (The Log)
create table imei_checks (
  id uuid default uuid_generate_v4() primary key,
  imei_hash varchar(64) not null, -- SHA-256 Hash
  device_id uuid references devices(id),
  blacklist_status varchar(50),
  ip_address varchar(45),
  user_agent text,
  created_at timestamp with time zone default now()
);

-- 3. MNP Checks Table
create table mnp_checks (
  id uuid default uuid_generate_v4() primary key,
  mobile_hash varchar(64) not null,
  current_provider varchar(50),
  original_provider varchar(50),
  ported boolean default false,
  telecom_circle varchar(100),
  created_at timestamp with time zone default now()
);

-- Indexes for performance
create index idx_devices_tac on devices(tac);
create index idx_imei_checks_hash on imei_checks(imei_hash);

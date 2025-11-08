
# Prepare the data for the dashboard in JSON format
import json

# Load the alumni data
df_alumni = pd.read_excel(file_path, sheet_name='GF ALUMNI DATA')

# Clean data - replace "DATA NOT AVAILABLE" with proper handling
df_alumni['WORK STATUS'] = df_alumni['WORK STATUS'].fillna('Unknown')
df_alumni['CURRENT LOCATION'] = df_alumni['CURRENT LOCATION'].fillna('Unknown')
df_alumni['ORGANISATION'] = df_alumni['ORGANISATION'].fillna('Unknown')

# Group by location for map data
location_counts = df_alumni['CURRENT LOCATION'].value_counts().to_dict()

# Group by work status
work_status_counts = df_alumni['WORK STATUS'].value_counts().to_dict()

# Group by batch
batch_counts = df_alumni['GF BATCH'].value_counts().sort_index().to_dict()

# Top organisations
org_counts = df_alumni['ORGANISATION'].value_counts().head(10).to_dict()

# Group by college
college_counts = df_alumni['COLLEGE'].value_counts().head(10).to_dict()

# Fellowship locations
fellowship_loc_counts = df_alumni['FELLOWSHIP LOCATION'].value_counts().to_dict()

print("Location counts (top 15):")
location_top_15 = dict(sorted(location_counts.items(), key=lambda x: x[1], reverse=True)[:15])
print(location_top_15)

print("\nWork Status counts:")
print(work_status_counts)

print("\nBatch counts:")
print(batch_counts)

print("\nTop 10 Organizations:")
print(org_counts)

print("\nTop 10 Colleges:")
print(college_counts)

print("\nFellowship Locations:")
print(fellowship_loc_counts)

# Create comprehensive JSON dataset
dashboard_data = {
    "locationCounts": location_top_15,
    "workStatusCounts": work_status_counts,
    "batchCounts": batch_counts,
    "topOrganizations": org_counts,
    "topColleges": college_counts,
    "fellowshipLocations": fellowship_loc_counts,
    "totalAlumni": len(df_alumni),
    "totalBatches": df_alumni['GF BATCH'].nunique()
}

print("\n\nTotal Alumni:", dashboard_data['totalAlumni'])
print("Total Batches:", dashboard_data['totalBatches'])

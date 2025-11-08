
# Load the second sheet with actual alumni data
df_alumni = pd.read_excel(file_path, sheet_name='GF ALUMNI DATA')
print("Alumni data shape:", df_alumni.shape)
print("\nColumn names:")
print(df_alumni.columns.tolist())
print("\nFirst few rows:")
print(df_alumni.head(10))
print("\nData info:")
print(df_alumni.info())
print("\nUnique values in key columns:")
for col in df_alumni.columns:
    if df_alumni[col].dtype == 'object':
        unique_count = df_alumni[col].nunique()
        if unique_count < 30:
            print(f"\n{col}: {unique_count} unique values")
            print(df_alumni[col].value_counts().head(10))

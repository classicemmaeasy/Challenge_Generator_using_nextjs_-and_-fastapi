import sqlite3

# 1. Connect to your database file
conn = sqlite3.connect('database.db')
cursor = conn.cursor()

try:
    # 2. Execute the rename command
    cursor.execute("ALTER TABLE challenge_quotas RENAME COLUMN remaining_quota TO quota_remaining;")
    conn.commit()
    print("Migration successful: column renamed to quota_remaining")
except Exception as e:
    print(f"Error: {e}")
finally:
    conn.close()
